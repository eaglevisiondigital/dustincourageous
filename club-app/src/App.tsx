import { preservesFamilyWorkspace } from "./lib/sessionTransitions";
import { authFeedback, authIsRateLimited, emailRetrySeconds, authRedirectFeedback } from "./lib/authFeedback";
import { adultSignupMetadata } from "./lib/adultSignup";
import { FormEvent, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "./lib/supabase";
import { registerCurrentInstallation } from "./lib/installations";
import { childProfileInput, householdInput, createOnboardingAttempt } from "./lib/onboarding";
import { readChildDashboard, type ChildSnapshot } from "./lib/childDashboard";
import { PasswordField } from "./components/PasswordField";
import { rememberPlan } from "./lib/planChoice";
import { PaidMembershipTiers } from "./components/PaidMembershipTiers";
import { familyControlLabel, familyRoleLabel, familyRoleLower, type FamilyRelationship } from "./lib/familyDisplay";
import { parseAdventureEntry } from "./lib/adventureEntry";
import { FamilyAccessOverview } from "./components/FamilyAccessOverview";

const AdminPortal = lazy(() =>
  import("./components/AdminPortal").then((module) => ({ default: module.AdminPortal }))
);
const ChallengeDialog = lazy(() => import("./components/ChallengeDialog").then((module) => ({ default: module.ChallengeDialog })));
const RewardsPanel = lazy(() => import("./components/RewardsPanel").then((module) => ({ default: module.RewardsPanel })));
const NotificationsPanel = lazy(() => import("./components/NotificationsPanel").then((module) => ({ default: module.NotificationsPanel })));
const InviteAccept = lazy(() => import("./components/InviteAccept").then((module) => ({ default: module.InviteAccept })));
const OrganizationInviteAccept = lazy(() => import("./components/OrganizationInviteAccept").then((module) => ({ default: module.OrganizationInviteAccept })));
const LeaderOnlyPortal = lazy(() => import("./components/LeaderOnlyPortal").then((module) => ({ default: module.LeaderOnlyPortal })));
const KidHomeFocus = lazy(() => import("./components/KidHomeFocus").then((module) => ({ default: module.KidHomeFocus })));
const GuardianPinSetup = lazy(() => import("./components/GuardianPin").then((module) => ({ default: module.GuardianPinSetup })));
const GuardianUnlockDialog = lazy(() => import("./components/GuardianPin").then((module) => ({ default: module.GuardianUnlockDialog })));
const TrophyRoom = lazy(() => import("./components/TrophyRoom").then((module) => ({ default: module.TrophyRoom })));
const BibleHub = lazy(() => import("./components/BibleHub").then((module) => ({ default: module.BibleHub })));
const Bookshelf = lazy(() => import("./components/Bookshelf").then((module) => ({ default: module.Bookshelf })));
const ActivitiesHub = lazy(() => import("./components/ActivitiesHub").then((module) => ({ default: module.ActivitiesHub })));
const FamilyStore = lazy(() => import("./components/FamilyStore").then((module) => ({ default: module.FamilyStore })));
const ParentApprovals = lazy(() => import("./components/ParentApprovals").then((module) => ({ default: module.ParentApprovals })));
const ParentProgressOverview = lazy(() => import("./components/ParentProgressOverview").then((module) => ({ default: module.ParentProgressOverview })));
const FamilyActivityHistory = lazy(() => import("./components/FamilyActivityHistory").then(module => ({ default: module.FamilyActivityHistory })));
const FamilyAssignments = lazy(() => import("./components/FamilyAssignments").then(module => ({ default: module.FamilyAssignments })));
const FamilyChallenges = lazy(() => import("./components/FamilyChallengeActivity").then(module => ({ default: module.FamilyChallenges })));
const FamilyFaithAtHome = lazy(() => import("./components/FamilyFaithAtHome").then((module) => ({ default: module.FamilyFaithAtHome })));
const FamilyGroupsCard = lazy(() => import("./components/FamilyGroupsCard").then((module) => ({ default: module.FamilyGroupsCard })));
const FamilyEventsCard = lazy(() => import("./components/FamilyEventsCard").then((module) => ({ default: module.FamilyEventsCard })));
const ParentChildProgress = lazy(() => import("./components/ParentChildProgress").then((module) => ({ default: module.ParentChildProgress })));
const MembershipAccessCard = lazy(() => import("./components/MembershipAccessCard").then((module) => ({ default: module.MembershipAccessCard })));
const OrderHistoryCard = lazy(() => import("./components/OrderHistoryCard").then((module) => ({ default: module.OrderHistoryCard })));
const LeaderGroupsHub = lazy(() => import("./components/LeaderGroupsHub").then((module) => ({ default: module.LeaderGroupsHub })));
const ReferralSupportCard = lazy(() => import("./components/ReferralSupportCard").then((module) => ({ default: module.ReferralSupportCard })));
const PrivacyDataControls = lazy(() => import("./components/PrivacyDataControls").then((module) => ({ default: module.PrivacyDataControls })));
const FamilySettings = lazy(() => import("./components/FamilySettings").then((module) => ({ default: module.FamilySettings })));

type Household = {
  id: string;
  name: string;
  timezone: string;
  status: string;
};

type Child = {
  id: string;
  household_id: string;
  display_name: string;
  birth_year: number | null;
  avatar_key: string | null;
};

type HouseholdMembershipRow = {
  household_id: string;
  role: string;
  households: Household | Household[] | null;
};

type Challenge = {
  id: string;
  title: string;
  description: string | null;
  challenge_type: string;
  xp_reward: number;
  access_level: string;
  parent_approval_required: boolean;
};

const shieldUrl = "https://dustincourageous.com/assets/images/dc-shield.jpeg";

function Brand() {
  return (
    <div className="brand">
      <img src={shieldUrl} alt="Dustin Courageous DC Shield" />
      <div>
        <strong>Dustin Courageous</strong>
        <span>Adventure Club</span>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <main className="loading-screen">
      <Brand />
      <div className="loader" aria-label="Loading" />
      <p>Preparing your adventure...</p>
    </main>
  );
}

function AuthScreen({ initialMessage = "" }: { initialMessage?: string }) {
  const leaderInvitation = window.location.pathname.startsWith("/org-invite");
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">(
    () => parseAdventureEntry(window.location.pathname,window.location.search).join ? "signup" : "signin"
  );
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [cellPhone, setCellPhone] = useState("");
  const [relationship, setRelationship] = useState<FamilyRelationship | "">("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState(initialMessage);
  const [confirmationPending, setConfirmationPending] = useState(false);
  const authBusy = useRef(false);
  const emailRetryAt = useRef(0);
  const [emailWait, setEmailWait] = useState(0);
  useEffect(() => {
    if (!emailWait) return;
    const timer = window.setInterval(() => setEmailWait(emailRetrySeconds(emailRetryAt.current, Date.now())), 1000);
    return () => window.clearInterval(timer);
  }, [emailWait > 0]);
  function pauseEmailRequests() {
    emailRetryAt.current = Date.now() + 60000;
    setEmailWait(60);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (authBusy.current || (mode !== "signin" && emailRetrySeconds(emailRetryAt.current, Date.now()) > 0)) return;
    authBusy.current = true;
    setWorking(true);
    setMessage("");
    try {
    if (mode === "signup" && !leaderInvitation && !relationship) {
      setMessage("Please choose Parent or Guardian.");
      return;
    }
    if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: window.location.origin + "/club/"
      });
      if (!error || authIsRateLimited(error)) pauseEmailRequests();
      setMessage(
        error
          ? authFeedback(error)
          : "If an Adventure Club account uses that email, a secure password reset link is on its way."
      );
      return;
    }

    let signupMetadata;
    if (mode === "signup") {
      try { signupMetadata = adultSignupMetadata(firstName, lastName, cellPhone, relationship, leaderInvitation); }
      catch (error) { setMessage(error instanceof Error ? error.message : "Check the adult account details."); return; }
    }
    const result =
      mode === "signup"
        ? await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              emailRedirectTo: window.location.origin + window.location.pathname + window.location.search,
              data: signupMetadata
            }
          })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password });

    setWorking(false);

    if (result.error) {
      setMessage(authFeedback(result.error));
      if (result.error.code === "email_not_confirmed") setConfirmationPending(true);
      if (mode === "signup" && authIsRateLimited(result.error)) pauseEmailRequests();
      return;
    }

    if (result.data.session) {
      localStorage.removeItem("dc_adventure_club_kid_locked");
    }

    if (mode === "signup" && !result.data.session) {
      pauseEmailRequests();
      setMessage("Check your email to confirm your adult account, then come back and sign in. Check the address above and your spam folder if the email does not arrive.");
      setConfirmationPending(true);
    }
    } catch {
      setMessage("We could not complete that request. Check your connection and try again.");
    } finally { authBusy.current = false; setWorking(false); }
  }

  async function resendConfirmation() {
    if (!email.trim() || authBusy.current || emailRetrySeconds(emailRetryAt.current, Date.now()) > 0) return;
    authBusy.current = true;
    setWorking(true);
    setMessage("");
    try {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: window.location.origin + window.location.pathname + window.location.search }
    });
    setWorking(false);
    if (!error || authIsRateLimited(error)) pauseEmailRequests();
    setMessage(error ? authFeedback(error) : "A new confirmation email has been requested. Please check your inbox and spam folder.");
    } catch {
      setMessage("We could not request another confirmation email. Please try again.");
    } finally { authBusy.current = false; setWorking(false); }
  }

  return (
    <main className="auth-layout">
      <section className="auth-story">
        <div className="story-overlay" />
        <div className="story-content">
          <Brand />
          <p className="eyebrow">Faith. Courage. Victory.</p>
          <h1>Big adventures begin with knowing who you are in Christ.</h1>
          <p>
            A family experience controlled by a parent or guardian, where kids grow in faith, take on courageous
            challenges, learn God's Word, earn rewards, and keep moving forward.
          </p>
          <div className="trust-row">
            <span>Parent/Guardian Controlled</span>
            <span>No Child Email Required</span>
            <span>Family First</span>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <p className="eyebrow red">
            {leaderInvitation ? "Adventure Club Adult Access" : "Adventure Club Family Access"}
          </p>
          <h2>
            {mode === "forgot"
              ? "Reset your password"
              : mode === "signin"
              ? "Welcome back"
              : leaderInvitation
                ? "Create your adult account"
                : "Create your family account"}
          </h2>
          <p className="muted">
            {mode === "forgot"
              ? "Enter the adult account email. We will send a secure link if the account exists."
              : leaderInvitation
              ? "Use the exact email address that received the organization invitation. Leader access does not require a child or family household."
              : "Parents and guardians manage the account. Children participate through protected family profiles."}
          </p>

          <form onSubmit={submit} className="form-stack">
            {mode === "signup" && (
              <label>
                Adult First Name
                <input
                  required
                  autoComplete="given-name"
                  maxLength={80}
                  value={firstName}
                  disabled={working}
                  onChange={(event) => setFirstName(event.target.value)}
                />
              </label>
            )}
            {mode === "signup" && <>
              <label>Adult Last Name
                <input required autoComplete="family-name" maxLength={80} value={lastName} disabled={working} onChange={event => setLastName(event.target.value)}/>
              </label>
              <label>Cell Phone (Optional)
                <input type="tel" autoComplete="tel" maxLength={40} value={cellPhone} disabled={working} aria-describedby="adult-phone-help" onChange={event => setCellPhone(event.target.value)}/>
              </label>
              <p id="adult-phone-help" className="muted">Use the adult account holder’s number. This does not enable text messages or phone sign-in. Email is required for account confirmation and recovery.</p>
            </>}
            {mode === "signup" && !leaderInvitation && <label>I Am A
              <select required disabled={working} value={relationship} onChange={event => setRelationship(event.target.value as FamilyRelationship | "")}>
                <option value="" disabled>Choose Parent Or Guardian</option>
                <option value="parent">Parent</option><option value="guardian">Guardian</option>
              </select>
            </label>}
            <label>
              Email
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                disabled={working}
                onChange={(event) => { setEmail(event.target.value); setConfirmationPending(false); }}
              />
            </label>
            {mode !== "forgot" && (
                <PasswordField
                  key={mode}
                  label="Password"
                  required
                  minLength={8}
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  value={password}
                  disabled={working}
                  onChange={(event) => setPassword(event.target.value)}
                />
            )}

            {message && <div className="form-message" role="status">{message}</div>}

            {emailWait > 0 && <p className="muted">Please wait {emailWait} seconds before requesting another email. You can still sign in.</p>}
            <button className="primary-button" disabled={working || (mode !== "signin" && emailWait > 0)} type="submit">
              {working ? "Working..." : mode === "forgot" ? "Send Secure Reset Link" : mode === "signin" ? "Sign In" : "Create Family Account"}
            </button>
            {confirmationPending && (
              <button className="secondary-button" disabled={working || emailWait > 0} type="button" onClick={() => void resendConfirmation()}>
                Resend Confirmation Email
              </button>
            )}
          </form>

          <div className="auth-link-row">
            <button
              type="button"
              className="text-button"
              disabled={working}
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setMessage("");
                setConfirmationPending(false);
              }}
            >
              {mode === "signin" ? "New family? Create An Account" : "Back To Sign In"}
            </button>
            {mode === "signin" && (
              <button type="button" disabled={working} className="text-button" onClick={() => { setMode("forgot"); setMessage(""); setConfirmationPending(false); }}>
                Forgot Password?
              </button>
            )}
          </div>

          {mode === "signup" && !leaderInvitation && (
            <section className="settings-card" aria-labelledby="signup-paid-membership">
              <h2 id="signup-paid-membership">Adventure Club paid membership</h2>
              <PaidMembershipTiers />
            </section>
          )}

          <p className="privacy-note">
            Dustin Courageous does not require children to create email accounts. Family access is controlled
            by a parent or guardian.
          </p>
        </div>
      </section>
    </main>
  );
}

function ResetPasswordScreen({ onComplete, relationship }: { onComplete: () => void; relationship?: unknown }) {
  const roleLabel = familyRoleLabel(relationship);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");
  const busy = useRef(false);
  const [saved, setSaved] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy.current) return;
    setMessage("");
    if (password.length < 8) {
      setMessage("Choose a password with at least 8 characters.");
      return;
    }
    if (password !== confirmation) {
      setMessage("The passwords do not match.");
      return;
    }

    busy.current = true;
    setWorking(true);
    try {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setMessage(authFeedback(error));
      return;
    }
    setPassword("");
    setConfirmation("");
    setSaved(true);
    } catch {
      setMessage("We could not confirm the password update. Try again, or sign in with your new password if it was saved.");
    } finally { busy.current = false; setWorking(false); }
  }

  async function returnToSignIn() {
    if (busy.current) return;
    busy.current = true; setWorking(true); setMessage("");
    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) throw error;
      sessionStorage.removeItem("dc_guardian_session_token");
      onComplete();
    } catch { setMessage("We could not return to sign-in. Check your connection and try again."); }
    finally { busy.current = false; setWorking(false); }
  }

  if (saved) return <main className="setup-page"><div className="setup-card">
    <Brand /><h1>Password Updated</h1>
    <p role="status">Your new password has been saved. Use it the next time you sign in.</p>
    <button type="button" className="primary-button" onClick={onComplete}>Continue To Adventure Club</button>
  </div></main>;

  return (
    <main className="setup-page">
      <div className="setup-card">
        <Brand />
        <p className="eyebrow red">{roleLabel} Account</p>
        <h1>Choose a new password</h1>
        <p className="muted">This updates the password for the adult Adventure Club account.</p>
        <form className="form-stack" onSubmit={submit}>
          <PasswordField label="New Password" required disabled={working} minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <PasswordField label="Confirm New Password" required disabled={working} minLength={8} autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} />
          {message && <div className="form-message" role="alert">{message}</div>}
          <button className="primary-button" disabled={working}>
            {working ? "Updating..." : "Update Password"}
          </button>
        </form>
        <button type="button" className="text-button" disabled={working} onClick={() => void returnToSignIn()}>Return To Sign In</button>
      </div>
    </main>
  );
}

function HouseholdSetup({ user, onComplete }: { user: User; onComplete: () => Promise<void> }) {
  const roleLabel = familyRoleLabel(user.user_metadata?.family_relationship);
  const roleLower = familyRoleLower(user.user_metadata?.family_relationship);
  const defaultName = user.user_metadata?.last_name ? `${user.user_metadata.last_name} Family` : "My Family";
  const [name, setName] = useState(defaultName);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const attempt = useRef(createOnboardingAttempt());
  const busy = useRef(false);
  const needsRefresh = attempt.current.state() === "saved" || attempt.current.state() === "uncertain";

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setWorking(true);
    setError("");
    try {
      if (!needsRefresh) {
        const input = householdInput(name, acceptedTerms, Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Chicago");
        await attempt.current.run(() => supabase.rpc("create_household_with_consent", input));
      }
      await onComplete();
    } catch (cause) {
      setError(attempt.current.state() === "uncertain"
        ? "We could not confirm whether your family hub was saved. Refresh your family hub to check before creating another."
        : attempt.current.state() === "saved"
          ? "Your family hub was created. Refresh to continue setup."
          : cause instanceof Error ? cause.message : "We could not create your family hub. Please try again.");
    } finally { busy.current = false; setWorking(false); }
  }

  return (
    <main className="setup-page">
      <div className="setup-card">
        <Brand />
        <p className="eyebrow red">Step 1 of 3</p>
        <h1>Create your family hub</h1>
        <p className="muted">
          Your household keeps every child's progress, badges, adventures, rewards, and membership access together.
        </p>

        <form onSubmit={submit} className="form-stack">
          <label>
            Family hub name
            <input required disabled={working || needsRefresh} value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="onboarding-consent">
            <input
              type="checkbox"
              checked={acceptedTerms}
              disabled={working || needsRefresh}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
            />
            <span>
              I am the {roleLower} account holder and agree to the current {roleLabel} Account Terms for this family hub.
            </span>
          </label>
          {error && <div className="form-message" role="alert">{error}</div>}
          <button className="primary-button" disabled={working}>
            {working ? "Please wait..." : needsRefresh ? "Refresh family hub" : "Create family hub"}
          </button>
        </form>
      </div>
    </main>
  );
}

function AddChildForm({
  household,
  user,
  onAdded,
  compact = false
}: {
  household: Household;
  user: User;
  onAdded: () => Promise<void>;
  compact?: boolean;
}) {
  const roleLower = familyRoleLower(user.user_metadata?.family_relationship);
  const [name, setName] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const attempt = useRef(createOnboardingAttempt());
  const busy = useRef(false);
  const needsRefresh = attempt.current.state() === "saved" || attempt.current.state() === "uncertain";

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setWorking(true);
    setError("");
    try {
      if (!needsRefresh) {
        const input = childProfileInput(name, birthYear, guardianConsent);
        await attempt.current.run(() => supabase.rpc("create_child_with_consent", { p_household_id: household.id, ...input }));
      }
      await onAdded();
    } catch (cause) {
      setError(attempt.current.state() === "uncertain"
        ? "We could not confirm whether the profile was saved. Refresh your family profiles to check before adding this child again."
        : attempt.current.state() === "saved"
          ? "The child profile was saved. Refresh your family profiles to continue."
          : cause instanceof Error ? cause.message : "We could not add this profile. Please try again.");
    } finally { busy.current = false; setWorking(false); }
  }

  return (
    <form className={compact ? "child-form compact" : "child-form"} onSubmit={submit}>
      <div>
        <label>
          Child's first name or nickname
          <input required disabled={working || needsRefresh} value={name} onChange={(event) => setName(event.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Birth year <span className="optional">(optional)</span>
          <input
            type="number"
            min="2008"
            max={new Date().getFullYear()}
            inputMode="numeric"
            value={birthYear}
            disabled={working || needsRefresh}
            onChange={(event) => setBirthYear(event.target.value)}
          />
        </label>
      </div>
      <label className="child-consent">
        <input
          type="checkbox"
          checked={guardianConsent}
          disabled={working || needsRefresh}
          onChange={(event) => setGuardianConsent(event.target.checked)}
        />
        <span>
          I am the {roleLower} and approve this protected child profile for Adventure Club participation.
        </span>
      </label>
      {error && <div className="form-message" role="alert">{error}</div>}
      <button className="secondary-button" disabled={working}>
        {working ? "Please wait..." : needsRefresh ? "Refresh family profiles" : "Add child profile"}
      </button>
    </form>
  );
}

function EmptyFamily({
  household,
  user,
  onAdded
}: {
  household: Household;
  user: User;
  onAdded: () => Promise<void>;
}) {
  return (
    <main className="setup-page">
      <div className="setup-card wide">
        <Brand />
        <p className="eyebrow red">Step 2 of 3</p>
        <h1>Add your first adventurer</h1>
        <p className="muted">
          Children do not need an email address or separate internet account. You create and manage their protected profile.
        </p>
        <AddChildForm key={household.id+":"+user.id} household={household} user={user} onAdded={onAdded} />
      </div>
    </main>
  );
}

function FamilyPortal({
  user,
  household,
  children,
  reload,
  adminRole,
  onAdmin
}: {
  user: User;
  household: Household;
  children: Child[];
  reload: () => Promise<void>;
  adminRole: string | null;
  onAdmin: () => void;
}) {
  const relationship = user.user_metadata?.family_relationship;
  const roleLabel = familyRoleLabel(relationship);
  const roleLower = familyRoleLower(relationship);
  const [selectedChildId, setSelectedChildId] = useState(children[0]?.id ?? "");
  const [snapshot, setSnapshot] = useState<ChildSnapshot>({
    xp: 0,
    badges: 0,
    weeklyStars: 0,
    streak: 0,
    completedChallenges: 0
  });
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [dashboardChildId, setDashboardChildId] = useState("");
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");
  const dashboardVersion = useRef(0);
  const challengeRequestVersion = useRef(0);
  const [challengeError, setChallengeError] = useState("");
  const [addingChild, setAddingChild] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<{ childId: string; challenge: Challenge } | null>(null);
  const [kidLocked, setKidLocked] = useState(
    () => localStorage.getItem("dc_adventure_club_kid_locked") === "1"
  );
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [view, setView] = useState<"kid" | "parent">(
    () => localStorage.getItem("dc_adventure_club_kid_locked") === "1" ||
      parseAdventureEntry(window.location.pathname,window.location.search).join ? "kid" : "parent"
  );
  const [kidSection, setKidSection] = useState<"home" | "bible" | "books" | "activities" | "trophies">(
    () => parseAdventureEntry(window.location.pathname,window.location.search).section
  );
  const [parentSection, setParentSection] = useState<"overview" | "faith" | "groups" | "events" | "store" | "settings">(
    () => ["success", "canceled"].includes(new URLSearchParams(window.location.search).get("checkout") ?? "")
      ? "store" : "overview"
  );

  const selectedChild = useMemo(
    () => children.find((child) => child.id === selectedChildId) ?? children[0],
    [children, selectedChildId]
  );
  const currentChildId = useRef(selectedChild?.id);
  currentChildId.current = selectedChild?.id;

  function selectChild(childId: string) {
    if (childId === currentChildId.current) return;
    challengeRequestVersion.current += 1;
    dashboardVersion.current += 1;
    currentChildId.current = childId;
    setSelectedChallenge(null);
    setChallengeError("");
    setDashboardError("");
    setSelectedChildId(childId);
  }

  function showChallenge(challenge: Challenge) {
    if (!selectedChild || currentChildId.current !== selectedChild.id) return;
    challengeRequestVersion.current += 1;
    setChallengeError("");
    setSelectedChallenge({ childId: selectedChild.id, challenge });
  }

  const loadChildDashboard = useCallback(async () => {
    if (!selectedChild || currentChildId.current !== selectedChild.id) return;
    const version = ++dashboardVersion.current;
    setDashboardLoading(true);
    setDashboardError("");
    try {
      const result = await readChildDashboard(supabase, selectedChild.id);
      if (version !== dashboardVersion.current || currentChildId.current !== selectedChild.id) return;
      setSnapshot(result.snapshot);
      setChallenges(result.challenges);
      setDashboardChildId(selectedChild.id);
    } catch {
      if (version === dashboardVersion.current && currentChildId.current === selectedChild.id) {
        setDashboardError("Your progress could not be loaded. Please try again.");
      }
    } finally {
      if (version === dashboardVersion.current && currentChildId.current === selectedChild.id) setDashboardLoading(false);
    }
  }, [selectedChild]);

  useEffect(() => {
    void loadChildDashboard();
    return () => { dashboardVersion.current += 1; challengeRequestVersion.current += 1; };
  }, [loadChildDashboard]);

  async function openChallengeById(challengeId: string) {
    if (!selectedChild || currentChildId.current !== selectedChild.id) return;
    const childId = selectedChild.id;
    const version = ++challengeRequestVersion.current;
    setChallengeError("");
    const existing = dashboardChildId === childId ? challenges.find((challenge) => challenge.id === challengeId) : null;
    if (existing) {
      showChallenge(existing);
      return;
    }

    try {
    const { data, error: challengeError } = await supabase
      .from("challenges")
      .select("id,title,description,challenge_type,xp_reward,access_level,parent_approval_required")
      .eq("id", challengeId)
      .neq("slug", "alpha-demo-choose-faith")
      .single();

    if (version !== challengeRequestVersion.current || currentChildId.current !== childId) return;
    if (challengeError || !data) throw new Error("Challenge unavailable");
    showChallenge(data as Challenge);
    } catch {
      if (version === challengeRequestVersion.current && currentChildId.current === childId) setChallengeError("This challenge could not be opened. Please try again.");
    }
  }

  async function signOut() {
    sessionStorage.removeItem("dc_guardian_session_token");
    await supabase.auth.signOut();
  }

  async function lockKidView() {
    sessionStorage.removeItem("dc_guardian_session_token");
    await supabase.rpc("revoke_guardian_unlock_sessions", {
      p_household_id: household.id
    });
    localStorage.setItem("dc_adventure_club_kid_locked", "1");
    setKidLocked(true);
    setView("kid");
  }

  return (
    <div className={view === "kid" ? "app-shell dc-global-template kid-experience-v2 dc-approved-skin" : "app-shell dc-global-template dc-family-skin"} data-template="dc-global-v1">
      <header className="app-header">
        <Brand />
        {view === "kid" && (<nav className="kid-subnav" aria-label="Kid area">
                <button
                  type="button"
                  className={kidSection === "home" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setKidSection("home")}
                >
                  <span className="kid-nav-icon" aria-hidden="true">⌂</span>
                  <span>Adventure Home</span>
                </button>
                <button
                  type="button"
                  className={kidSection === "bible" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setKidSection("bible")}
                >
                  <span className="kid-nav-icon" aria-hidden="true">⚡</span>
                  <span>Bible Basecamp</span>
                </button>
                <button
                  type="button"
                  className={kidSection === "books" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setKidSection("books")}
                >
                  <span className="kid-nav-icon" aria-hidden="true">📚</span>
                  <span>My Books</span>
                </button>
                <button
                  type="button"
                  className={kidSection === "activities" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setKidSection("activities")}
                >
                  <span className="kid-nav-icon" aria-hidden="true">🎨</span>
                  <span>Activities</span>
                </button>
                <button
                  type="button"
                  className={kidSection === "trophies" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setKidSection("trophies")}
                >
                  <span className="kid-nav-icon" aria-hidden="true">🏆</span>
                  <span>Trophy Room</span>
                </button>
              </nav>)}
        <div className="header-actions">
          {kidLocked ? (
            <>
              <span className="kid-lock-status">Kid View Locked</span>
              <button className="mode active" onClick={() => setUnlockOpen(true)}>
                Unlock Family Hub
              </button>
            </>
          ) : (
            <>
              <button
                className={view === "kid" ? "mode active" : "mode"}
                onClick={() => void lockKidView()}
              >
                Lock Kid View
              </button>
              <button className={view === "parent" ? "mode active" : "mode"} onClick={() => setView("parent")}>
                Family Hub
              </button>
              {adminRole && (
                <button className="text-button small" onClick={onAdmin}>
                  Admin
                </button>
              )}
              <button className="text-button small" onClick={signOut}>
                Sign Out
              </button>
            </>
          )}
        </div>
      </header>

      <div className="app-body">
        <aside className="side-panel">
          <p className="eyebrow">{view === "parent" ? "Family & Adventurers" : "Your Adventurers"}</p>
          <div className="children-list">
            {view === "parent" && !kidLocked && <button type="button" className={parentSection === "faith" ? "child-switcher active" : "child-switcher"} aria-pressed={parentSection === "faith"} onClick={() => setParentSection("faith")}><span className="avatar">F</span><span>Family</span></button>}
            {children.map((child) => (
              <button
                key={child.id}
                className={selectedChild?.id === child.id && !(view === "parent" && parentSection === "faith") ? "child-switcher active" : "child-switcher"}
                onClick={() => { selectChild(child.id); if(view === "parent" && parentSection === "faith") setParentSection("overview"); }}
              >
                <span className="avatar">{child.display_name.slice(0, 1).toUpperCase()}</span>
                <span>{child.display_name}</span>
              </button>
            ))}
          </div>
          {view === "parent" && !kidLocked && (
            <button className="add-link" onClick={() => setAddingChild((value) => !value)}>
              + Add Another Child
            </button>
          )}
          {view === "parent" && !kidLocked && addingChild && (
            <div className="side-form">
              <AddChildForm
                key={household.id+":"+user.id}
                compact
                household={household}
                user={user}
                onAdded={async () => {
                  await reload();
                  setAddingChild(false);
                }}
              />
            </div>
          )}
        </aside>

        <main className="portal-main">
          {challengeError && <p className="form-message" role="alert">{challengeError}</p>}
          <Suspense fallback={<div className="section-loading" role="status"><div className="loader" aria-hidden="true" /><p>Loading your adventure…</p></div>}>
          {view === "kid" ? (
            <>
              

              {kidSection === "trophies" && selectedChild ? (
                <TrophyRoom key={selectedChild.id} childId={selectedChild.id} childName={selectedChild.display_name} />
              ) : kidSection === "bible" && selectedChild ? (
                <BibleHub
                  key={selectedChild.id}
                  childId={selectedChild.id}
                  childName={selectedChild.display_name}
                  onProgress={loadChildDashboard}
                />
              ) : kidSection === "books" && selectedChild ? (
                <Bookshelf
                  key={selectedChild.id}
                  childId={selectedChild.id}
                  childName={selectedChild.display_name}
                  onProgress={loadChildDashboard}
                  onOpenChallenge={(challengeId) => void openChallengeById(challengeId)}
                  onOpenBible={() => setKidSection("bible")}
                  onOpenActivities={() => setKidSection("activities")}
                  relationship={relationship}
                />
              ) : kidSection === "activities" && selectedChild ? (
                <ActivitiesHub
                  key={selectedChild.id}
                  childId={selectedChild.id}
                  childName={selectedChild.display_name}
                  onProgress={loadChildDashboard}
                  relationship={relationship}
                />
              ) : (
                <>
              <section className="welcome-card kid-adventure-hero">
                <div className="kid-adventure-hero-copy">
                  <p className="eyebrow gold">Dustin Courageous Adventure Club</p>
                  <h1><span>Hey, </span><span className="dc-approved-name">{selectedChild?.display_name}!</span></h1>
                  <p>Ready for today’s adventure? Grow stronger in faith, walk in courage, and keep moving toward victory.</p>
                  <div className="kid-hero-motto">
                    <div className="dc-approved-motto">
                      <img src="/assets/approved-ui/faith-courage-victory-faith.png" width={108} height={122} alt="Faith." />
                      <img src="/assets/approved-ui/faith-courage-victory-courage.png" width={108} height={122} alt="Courage." />
                      <img src="/assets/approved-ui/faith-courage-victory-victory.png" width={108} height={122} alt="Victory." />
                    </div>
                  </div>
                </div>
                <img className="dc-approved-hero-art" src="/assets/approved-ui/home-hero-art.webp" width={839} height={372} alt="Dustin Courageous and his friends on an adventure" />
              </section>

              {selectedChild && (
                <KidHomeFocus
                  key={selectedChild.id}
                  childId={selectedChild.id}
                  onOpenBooks={() => setKidSection("books")}
                  onOpenBible={() => setKidSection("bible")}
                  onOpenActivities={() => setKidSection("activities")}
                  onOpenChallenge={(challengeId) => void openChallengeById(challengeId)}
                />
              )}

              {dashboardError ? (
                <div className="empty-state"><p role="alert">{dashboardError}</p><button className="secondary-button" onClick={()=>void loadChildDashboard()}>Try Again</button></div>
              ) : dashboardLoading || dashboardChildId !== selectedChild?.id ? (
                <p role="status">Loading your progress...</p>
              ) : (<>
              

              
              <section className="dc-approved-actions" aria-labelledby="dc-today-title">
                <div className="dc-approved-actions-heading">
                  <span className="dc-approved-compass" aria-hidden="true">✧</span>
                  <h2 id="dc-today-title">TODAY'S ADVENTURES</h2>
                  <span className="dc-approved-small-steps">SMALL STEPS. BIGGER FAITH.</span>
                </div>
                <div className="dc-approved-action-grid">
                  <button type="button" className="dc-approved-action dc-action-read" onClick={() => setKidSection("books")}>
                    <span className="dc-action-icon" aria-hidden="true">📖</span>
                    <span><strong>Read</strong><small>Continue your book adventure</small></span>
                    <span className="dc-action-arrow" aria-hidden="true">›</span>
                  </button>
                  <button type="button" className="dc-approved-action dc-action-bible" onClick={() => setKidSection("bible")}>
                    <span className="dc-action-icon" aria-hidden="true">⚡</span>
                    <span><strong>Bible Basecamp</strong><small>Learn God's Truth</small></span>
                    <span className="dc-action-arrow" aria-hidden="true">›</span>
                  </button>
                  <button type="button" className="dc-approved-action dc-action-color" onClick={() => setKidSection("activities")}>
                    <span className="dc-action-icon" aria-hidden="true">🎨</span>
                    <span><strong>Color &amp; Create</strong><small>Bring the story to life</small></span>
                    <span className="dc-action-arrow" aria-hidden="true">›</span>
                  </button>
                  <button type="button" className="dc-approved-action dc-action-mission"
                    onClick={() => challenges.length ? showChallenge(challenges[0]) : setKidSection("activities")}>
                    <span className="dc-action-icon" aria-hidden="true">🏆</span>
                    <span><strong>Courage Mission</strong><small>{challenges.length ? "Open today's challenge" : "Explore courage missions"}</small></span>
                    <span className="dc-action-arrow" aria-hidden="true">›</span>
                  </button>
                </div>
              </section>
              <section className="stats-grid five-up kid-stats" aria-label="Adventure progress">
                <article className="kid-stat xp"><span className="kid-stat-icon" aria-hidden="true">⚡</span><strong>{snapshot.xp}</strong><span>XP Earned</span></article>
                <article className="kid-stat stars"><span className="kid-stat-icon" aria-hidden="true">★</span><strong>{snapshot.weeklyStars}</strong><span>Weekly Stars</span></article>
                <article className="kid-stat badges"><span className="kid-stat-icon" aria-hidden="true">🛡️</span><strong>{snapshot.badges}</strong><span>Badges</span></article>
                <article className="kid-stat streak"><span className="kid-stat-icon" aria-hidden="true">🔥</span><strong>{snapshot.streak}</strong><span>Day Streak</span></article>
                <article className="kid-stat wins"><span className="kid-stat-icon" aria-hidden="true">🏆</span><strong>{snapshot.completedChallenges}</strong><span>Challenges Won</span></article>
              </section>
<section className="section-block">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow red">Keep Going</p>
                    <h2>More Courage Challenges</h2>
                  </div>
                  <span className="pill sentence-pill">{challenges.length ? `${challenges.length} ${challenges.length === 1 ? "challenge" : "challenges"} ready` : "Fresh challenges appear here"}</span>
                </div>

                {challenges.length ? (
                  <div className="challenge-grid">
                    {challenges.map((challenge) => (
                      <article className="challenge-card" key={challenge.id}>
                        <div className="challenge-top">
                          <span className="challenge-type">{challenge.challenge_type.replaceAll("_", " ")}</span>
                          <span className="xp-chip">+{challenge.xp_reward} XP</span>
                        </div>
                        <h3>{challenge.title}</h3>
                        <p>{challenge.description || "A new courage challenge is ready for you."}</p>
                        <button className="secondary-button" type="button" onClick={() => showChallenge(challenge)}>Open Challenge</button>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">★</div>
                    <h3>Your Adventure Club is ready.</h3>
                    <p>
                      New adventures are on the way. Explore Bible Basecamp or your Bookshelf while you wait.
                    </p>
                  </div>
                )}
              </section>
              </>)}
              <section className="identity-banner">
                <p className="eyebrow gold">Identity Connection • 1 John 4:4</p>
                <h2>Because Jesus is my Savior, God now lives in me!</h2>
                <p>The Greater One lives in me. Learn it. Say it. Live it. Give it away.</p>
              </section>
                </>
              )}
            </>
          ) : (
            <>
              <nav className="kid-subnav" aria-label="Family Hub area">
                <button
                  type="button"
                  className={parentSection === "overview" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setParentSection("overview")}
                >
                  Family Overview
                </button>
                <button
                  type="button"
                  className={parentSection === "faith" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setParentSection("faith")}
                >
                  Family
                </button>
                <button
                  type="button"
                  className={parentSection === "groups" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setParentSection("groups")}
                >
                  Groups
                </button>
                <button
                  type="button"
                  className={parentSection === "events" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setParentSection("events")}
                >
                  Events
                </button>
                <button
                  type="button"
                  className={parentSection === "store" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setParentSection("store")}
                >
                  Store
                </button>
                <button
                  type="button"
                  className={parentSection === "settings" ? "kid-subnav-button active" : "kid-subnav-button"}
                  onClick={() => setParentSection("settings")}
                >
                  Membership & Settings
                </button>
              </nav>

              {parentSection === "store" ? (
                <FamilyStore key={household.id} householdId={household.id} />
              ) : parentSection === "settings" ? (
                <>
                  <MembershipAccessCard householdId={household.id} />
                  <OrderHistoryCard key={household.id} householdId={household.id} />
                  <LeaderGroupsHub />
                  <ReferralSupportCard key={"referral:"+household.id+":"+user.id} householdId={household.id} user={user} />
                  <PrivacyDataControls
                    key={"privacy:"+household.id+":"+user.id}
                    householdId={household.id}
                    user={user}
                    onHouseholdUpdated={reload}
                  />
                  <FamilySettings
                    user={user}
                    householdId={household.id}
                    householdName={household.name}
                    timezone={household.timezone}
                    onHouseholdUpdated={reload}
                  />
                </>
              ) : parentSection === "faith" ? (
                <div className="family-workspace" key={household.id}>
                  <div><p className="eyebrow gold">Together As A Family</p><h1>Family Activities</h1><p className="muted">Choose an activity, check who took part, and save each child’s participation or completion.</p></div>
                  <FamilyAssignments householdId={household.id} children={children.map(child=>({id:child.id,display_name:child.display_name}))}/>
                  <FamilyChallenges householdId={household.id} children={children.map(child=>({id:child.id,display_name:child.display_name}))}/>
                  <ParentApprovals key={`approvals:${household.id}`} householdId={household.id} childIds={children.map(child=>child.id)} relationship={relationship} />
                  <FamilyFaithAtHome key={`faith:${household.id}`} householdId={household.id} children={children.map(child=>({id:child.id,display_name:child.display_name}))}/>
                  <FamilyActivityHistory key={`history:${household.id}`} householdId={household.id} children={children.map(child=>({id:child.id,display_name:child.display_name}))}/>
                </div>
              ) : parentSection === "groups" ? (
                <FamilyGroupsCard
                  key={household.id}
                  onSelectChild={selectChild}
                  children={children.map((child) => ({ id: child.id, display_name: child.display_name }))}
                  selectedChildId={selectedChild?.id ?? ""}
                  onOpenChallenge={(challengeId) => void openChallengeById(challengeId)}
                />
              ) : parentSection === "events" ? (
                <FamilyEventsCard
                  key={household.id}
                  householdId={household.id}
                  children={children.map((child) => ({ id: child.id, display_name: child.display_name }))}
                  selectedChildId={selectedChild?.id ?? ""}
                />
              ) : (
                <>
              <section className="parent-hero dc-family-hero">
                <div>
                  <p className="dc-family-hero-kicker">DUSTIN COURAGEOUS ADVENTURE CLUB</p>
                  <p className="eyebrow red">Family Hub</p>
                  <h1>{household.name}</h1>
                  <p>See progress, manage profiles, approve rewards, and help your kids keep growing.</p>
                </div>
                <div className="dc-family-hero-right">
                  <div className="household-badge">{familyControlLabel(user.user_metadata?.family_relationship)}</div>
                  <div className="dc-family-values" aria-label="Faith Courage Victory Family">
                    <span>✝<small>FAITH</small></span>
                    <span>◆<small>COURAGE</small></span>
                    <span>★<small>VICTORY</small></span>
                    <span>♥<small>FAMILY</small></span>
                  </div>
                </div>
              </section>

              <section className="family-grid">
                {children.map((child) => (
                  <article className="family-child-card" key={child.id}>
                    <div className="avatar large">{child.display_name.slice(0, 1).toUpperCase()}</div>
                    <div>
                      <h3>{child.display_name}</h3>
                      <p>{child.birth_year ? `Birth year ${child.birth_year}` : "Protected child profile"}</p>
                    </div>
                    <button
                      className="text-button small"
                      onClick={() => {
                        selectChild(child.id);
                        setKidSection("home");
                        setView("kid");
                      }}
                    >
                      View Adventure
                    </button>
                  </article>
                ))}
              </section>

              <FamilyAccessOverview
                householdId={household.id}
                children={children.map(child=>({id:child.id,display_name:child.display_name}))}
                onOpenBooks={childId=>{selectChild(childId);setKidSection("books");setView("kid");}}
                onOpenActivities={childId=>{selectChild(childId);setKidSection("activities");setView("kid");}}
              />
              <MembershipAccessCard householdId={household.id} />
              <section className="parent-modules">
                <article><span>Progress</span><strong>See XP, streaks, badges, and completed challenges.</strong></article>
                <article><span>Rewards</span><strong>Review and approve rewards your kids unlock.</strong></article>
                <article><span>Faith At Home</span><strong>Read, talk, pray, and take a practical faith step together.</strong></article>
                <article><span>Membership</span><strong>Manage Adventure Club access for the whole household.</strong></article>
              </section>

              <ParentApprovals
                householdId={household.id}
                childIds={children.map((child) => child.id)}
                relationship={relationship}
              />

              <ParentProgressOverview
                key={household.id+":"+user.id}
                householdId={household.id}
                selectedChildId={selectedChild?.id ?? ""}
                onSelectChild={selectChild}
                onOpenChild={(childId) => {
                  selectChild(childId);
                  setKidSection("home");
                  setView("kid");
                }}
              />

              {selectedChild && (
                <>
                  <ParentChildProgress key={selectedChild.id} childId={selectedChild.id} childName={selectedChild.display_name} />
                  <div className="family-detail-grid">
                    <RewardsPanel key={selectedChild.id} childId={selectedChild.id} userId={user.id} relationship={relationship} />
                    <NotificationsPanel key={user.id} userId={user.id} />
                  </div>
                </>
              )}
                </>
              )}
            </>
          )}
          </Suspense>
        </main>
      </div>

      {selectedChallenge && selectedChild && selectedChallenge.childId === selectedChild.id && (
        <Suspense fallback={null}>
        <ChallengeDialog
          key={`${selectedChild.id}:${selectedChallenge.challenge.id}`}
          challenge={selectedChallenge.challenge}
          childId={selectedChild.id}
          family={view === "parent" && !kidLocked ? {householdId:household.id,children:children.map(child=>({id:child.id,display_name:child.display_name}))} : undefined}
          relationship={relationship}
          onClose={() => setSelectedChallenge(null)}
          onCompleted={async () => {
            await loadChildDashboard();
            window.dispatchEvent(new Event("dc-progress-updated"));
          }}
        />
        </Suspense>
      )}

      {unlockOpen && (
        <Suspense fallback={null}>
        <GuardianUnlockDialog
          householdId={household.id}
          relationship={relationship}
          onClose={() => setUnlockOpen(false)}
          onUnlock={(token) => {
            sessionStorage.setItem("dc_guardian_session_token", token);
            localStorage.removeItem("dc_adventure_club_kid_locked");
            setKidLocked(false);
            setUnlockOpen(false);
            setView("parent");
          }}
          onSignOut={async () => {
            sessionStorage.removeItem("dc_guardian_session_token");
            await supabase.auth.signOut();
          }}
        />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const referralCode = new URLSearchParams(window.location.search).get("ref");
    if (referralCode) {
      localStorage.setItem(
        "dc_referral_code",
        referralCode.toUpperCase().replace(/[^A-F0-9]/g, "").slice(0, 10)
      );
    }
  }, []);
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [accountError, setAccountError] = useState("");
  const familyLoadVersion = useRef(0);
  const [household, setHousehold] = useState<Household | null>(null);
  const [children, setChildren] = useState<Child[]>([]);
  const [adminRole, setAdminRole] = useState<string | null>(null);
  const [hasOrganizationAccess, setHasOrganizationAccess] = useState(false);
  const [guardianPinConfigured, setGuardianPinConfigured] = useState<boolean | null>(null);
  const [adminUnlockOpen, setAdminUnlockOpen] = useState(false);
  const accountRoleLabel = familyRoleLabel(session?.user.user_metadata?.family_relationship);
  const accountRoleLower = familyRoleLower(session?.user.user_metadata?.family_relationship);
  const [passwordRecovery, setPasswordRecovery] = useState(
    () => window.location.hash.includes("type=recovery") || new URLSearchParams(window.location.search).get("type") === "recovery"
  );

  const authRedirectMessage = useMemo(() => {
    return authRedirectFeedback(window.location.search, window.location.hash);
  }, []);

  const loadFamily = useCallback(async (user: User) => {
    const version = ++familyLoadVersion.current;
    try {
    const { data: adminData, error: adminError } = await supabase
      .from("app_admins")
      .select("role,status")
      .eq("user_id", user.id)
      .eq("status", "active")
      .maybeSingle();

    if (adminError) throw adminError;

    const { data: orgMembershipData, error: orgMembershipError } = await supabase
      .from("organization_members")
      .select("id")
      .eq("user_id", user.id)
      .eq("status", "active")
      .limit(1)
      .maybeSingle();

    if (orgMembershipError) throw orgMembershipError;

    const { data: membershipData, error: membershipError } = await supabase
      .from("household_members")
      .select("household_id,role,households(id,name,timezone,status)")
      .eq("user_id", user.id)
      .eq("status", "active")
      .limit(1)
      .maybeSingle();

    if (membershipError) throw membershipError;

    const membership = membershipData as HouseholdMembershipRow | null;
    const joined = membership?.households;
    const currentHousehold = Array.isArray(joined) ? joined[0] : joined;
    if (version !== familyLoadVersion.current) return;
    if (membership && !currentHousehold) throw new Error("Household unavailable");

    if (!currentHousehold) {
      setAdminRole(adminData?.role ?? null);
      setHasOrganizationAccess(Boolean(orgMembershipData));
      setHousehold(null);
      setChildren([]);
      setGuardianPinConfigured(null);
      setAccountError("");
      return;
    }

    const [childResult, pinResult] = await Promise.all([
      supabase
        .from("child_profiles")
        .select("id,household_id,display_name,birth_year,avatar_key")
        .eq("household_id", currentHousehold.id)
        .eq("status", "active")
        .order("created_at", { ascending: true }),
      supabase.rpc("guardian_pin_status", {
        p_household_id: currentHousehold.id
      })
    ]);

    if (version !== familyLoadVersion.current) return;
    if (childResult.error) throw childResult.error;
    if (pinResult.error) throw pinResult.error;
    const pinStatus = pinResult.data?.[0];
    if (!pinStatus) throw new Error("Family PIN status unavailable");

    setAdminRole(adminData?.role ?? null);
    setHasOrganizationAccess(Boolean(orgMembershipData));
    setHousehold(currentHousehold);
    setChildren((childResult.data ?? []) as Child[]);
    setGuardianPinConfigured(pinStatus.configured);
    setAccountError("");

    void supabase.rpc("claim_marketing_leads_for_household", {
      p_household_id: currentHousehold.id
    });

    const storedReferralCode = localStorage.getItem("dc_referral_code");
    if (storedReferralCode) {
      void supabase
        .rpc("attribute_referral", {
          p_code: storedReferralCode,
          p_referred_household_id: currentHousehold.id,
          p_source: "adventure_club_signup"
        })
        .then(({ error }) => {
          if (!error) localStorage.removeItem("dc_referral_code");
        });
    }

    } catch (error) {
      if (version !== familyLoadVersion.current) return;
      setAccountError("We could not load your family account. Please try again. Your saved progress has not been changed.");
      throw error;
    }
  }, []);

  useEffect(() => {
    let disposed = false;
    let authVersion = 0;
    let eventVersion = 0;
    let acceptedUserId: string | null = null;
    let pendingLoad: ReturnType<typeof setTimeout> | undefined;
    const acceptSession = (nextSession: Session | null, event = "INITIAL_SESSION") => {
      const nextUserId = nextSession?.user.id ?? null;
      if (preservesFamilyWorkspace(acceptedUserId, nextUserId, event)) {
        // Retain pending family loads and mounted forms while updating auth metadata.
        setSession(nextSession);
        return;
      }
      acceptedUserId = nextUserId;
      const version = ++authVersion;
      familyLoadVersion.current += 1;
      clearTimeout(pendingLoad);
      setSession(nextSession);
      setAccountError("");
      if (!nextSession) {
        setHousehold(null);
        setChildren([]);
        setAdminRole(null);
        setHasOrganizationAccess(false);
        setGuardianPinConfigured(null);
        setPasswordRecovery(false);
        setLoading(false);
        return;
      }

      setLoading(true);
      // Run database calls after the auth callback releases its session lock.
      pendingLoad = setTimeout(() => {
        if (disposed || version !== authVersion) return;
        void registerCurrentInstallation().catch(() => {});
        void loadFamily(nextSession.user)
          .catch(() => {}) // loadFamily presents the recoverable error state.
          .finally(() => {
            if (!disposed && version === authVersion) setLoading(false);
          });
      }, 0);
    };

    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (disposed) return;
      eventVersion += 1;
      if (event === "SIGNED_OUT") rememberPlan(null);
      if (event === "PASSWORD_RECOVERY") setPasswordRecovery(true);
      acceptSession(nextSession, event);
    });

    const initialVersion = eventVersion;
    void supabase.auth.getSession().then(({ data, error }) => {
      if (disposed || eventVersion !== initialVersion) return;
      if (error) throw error;
      acceptSession(data.session);
    }).catch(() => {
      if (disposed || eventVersion !== initialVersion) return;
      setAccountError("We could not restore your sign-in. Please reload and try again.");
      setLoading(false);
    });

    return () => {
      disposed = true;
      familyLoadVersion.current += 1;
      clearTimeout(pendingLoad);
      listener.subscription.unsubscribe();
    };
  }, [loadFamily]);

  if (session?.user && passwordRecovery) {
    return (
      <ResetPasswordScreen
        relationship={session.user.user_metadata?.family_relationship}
        onComplete={() => {
          window.history.replaceState({}, document.title, "/club/");
          setPasswordRecovery(false);
          navigate("/club/", { replace: true });
        }}
      />
    );
  }

  if (loading) return <LoadingScreen />;

  if (accountError) {
    return (
      <main className="setup-page">
        <div className="setup-card">
          <Brand />
          <h1>Let’s reconnect</h1>
          <p role="alert" className="muted">{accountError}</p>
          <button className="primary-button" onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </main>
    );
  }
  if (!session?.user) return <AuthScreen initialMessage={authRedirectMessage} />;

  if (location.pathname.startsWith("/org-invite")) {
    const params = new URLSearchParams(location.search);
    const invitationId = params.get("id");
    const token = params.get("token");

    if (!invitationId || !token) {
      return (
        <main className="setup-page">
          <div className="setup-card">
            <Brand />
            <p className="eyebrow red">Leader Invitation</p>
            <h1>Invalid Invitation Link</h1>
            <p className="muted">This organization invitation link is incomplete.</p>
            <button className="secondary-button" onClick={() => navigate("/club/")}>
              Return To Adventure Club
            </button>
          </div>
        </main>
      );
    }

    return (
      <Suspense fallback={<LoadingScreen />}>
      <OrganizationInviteAccept
        key={invitationId+":"+token+":"+session.user.id}
        invitationId={invitationId}
        token={token}
        onCancel={() => navigate("/club/")}
        onAccepted={async () => {
          await loadFamily(session.user);
          navigate("/club/");
        }}
      />
      </Suspense>
    );
  }

  if (location.pathname.startsWith("/invite")) {
    const params = new URLSearchParams(location.search);
    const invitationId = params.get("id");
    const token = params.get("token");

    if (!invitationId || !token) {
      return (
        <main className="setup-page">
          <div className="setup-card">
            <Brand />
            <p className="eyebrow red">Invitation</p>
            <h1>Invalid Invitation Link</h1>
            <p className="muted">This family invitation link is incomplete.</p>
            <button className="secondary-button" onClick={() => navigate("/club/")}>Return To Adventure Club</button>
          </div>
        </main>
      );
    }

    return (
      <Suspense fallback={<LoadingScreen />}>
      <InviteAccept
        key={invitationId+":"+token+":"+session.user.id}
        signedInEmail={session.user.email??"your adult account"}
        onCancel={()=>navigate("/club/")}
        invitationId={invitationId}
        token={token}
        onAccepted={async () => {
          await loadFamily(session.user);
          navigate("/club/");
        }}
      />
      </Suspense>
    );
  }

  if (location.pathname.startsWith("/admin")) {
    if (!adminRole) {
      return (
        <main className="setup-page">
          <div className="setup-card">
            <Brand />
            <p className="eyebrow red">Restricted Area</p>
            <h1>Admin Access Required</h1>
            <p className="muted">This account is not currently assigned an Adventure Club admin role.</p>
            <button className="secondary-button" onClick={() => navigate("/club/")}>Return To Family Area</button>
          </div>
        </main>
      );
    }

    if (household && guardianPinConfigured === false) {
      return (
        <Suspense fallback={<LoadingScreen />}>
        <GuardianPinSetup
          key={household.id+":"+session.user.id}
          householdId={household.id}
          relationship={session.user.user_metadata?.family_relationship}
          onComplete={() => setGuardianPinConfigured(true)}
        />
        </Suspense>
      );
    }

    if (household && localStorage.getItem("dc_adventure_club_kid_locked") === "1") {
      return (
        <main className="setup-page">
          <div className="setup-card">
            <Brand />
            <p className="eyebrow red">{accountRoleLabel} Only</p>
            <h1>Unlock Family Hub first</h1>
            <p className="muted">Admin controls are available only after the {accountRoleLower} PIN unlocks Kid View.</p>
            <button className="primary-button" type="button" onClick={() => setAdminUnlockOpen(true)}>
              Enter {accountRoleLower} PIN
            </button>
            <button className="text-button" type="button" onClick={() => navigate("/club/")}>
              Return to Kid View
            </button>
          </div>
          {adminUnlockOpen && (
            <Suspense fallback={null}>
            <GuardianUnlockDialog
              householdId={household.id}
              relationship={session.user.user_metadata?.family_relationship}
              onClose={() => setAdminUnlockOpen(false)}
              onUnlock={(token) => {
                sessionStorage.setItem("dc_guardian_session_token", token);
                localStorage.removeItem("dc_adventure_club_kid_locked");
                setAdminUnlockOpen(false);
              }}
              onSignOut={async () => {
                sessionStorage.removeItem("dc_guardian_session_token");
                await supabase.auth.signOut();
              }}
            />
            </Suspense>
          )}
        </main>
      );
    }

    return (
      <Suspense fallback={<LoadingScreen />}>
        <AdminPortal user={session.user} role={adminRole} onExit={() => navigate("/club/")} />
      </Suspense>
    );
  }

  if (!household && hasOrganizationAccess) {
    return (
      <Suspense fallback={<LoadingScreen />}>
      <LeaderOnlyPortal
        user={session.user}
        adminRole={adminRole}
        onAdmin={() => navigate("/admin")}
      />
      </Suspense>
    );
  }

  if (!household) {
    return <HouseholdSetup key={session.user.id} user={session.user} onComplete={() => loadFamily(session.user)} />;
  }

  if (!children.length) {
    return <EmptyFamily household={household} user={session.user} onAdded={() => loadFamily(session.user)} />;
  }

  if (guardianPinConfigured === false) {
    return (
      <Suspense fallback={<LoadingScreen />}>
      <GuardianPinSetup
        key={household.id+":"+session.user.id}
        householdId={household.id}
        relationship={session.user.user_metadata?.family_relationship}
        onComplete={() => setGuardianPinConfigured(true)}
      />
      </Suspense>
    );
  }

  return (
    <FamilyPortal
      user={session.user}
      household={household}
      children={children}
      reload={() => loadFamily(session.user)}
      adminRole={adminRole}
      onAdmin={() => navigate("/admin")}
    />
  );
}
