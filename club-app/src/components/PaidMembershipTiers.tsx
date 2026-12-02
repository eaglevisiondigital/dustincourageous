import paidTiers from "../../../shared/club-membership-tiers.json";

const membershipMoney = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function PaidMembershipTiers() {
  return (
    <>
      <p className="settings-note">Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.</p>
      <div className="membership-plan-grid">
        {paidTiers.map(tier => (
          <article className="membership-plan-card" key={tier.sku}>
            <h3>{tier.option}</h3>
            <strong>{membershipMoney.format(tier.cents / 100)} / {tier.interval}</strong>
          </article>
        ))}
      </div>
    </>
  );
}
