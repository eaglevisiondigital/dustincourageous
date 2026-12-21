# Dustin Courageous Adventure Club audience declaration

**Draft for DT and David. No form has been filed.**

## Declaration

Dustin Courageous Adventure Club is for children ages 4 to 10 and their families. Parents, grandparents and children’s ministry leaders supervise children and make purchases.

We designed the Club for reading Dustin Courageous books, trying challenges, playing games, learning Bible verses and praying together. The stories teach children to put their faith in God. We exclude occult material, horror and the use of fear as entertainment. When the devil appears, he is smaller and wimpy, and he always loses. We begin each prayer with “Dear God,” followed by the prayer.

Books open inside the buyer’s account. To prevent book sharing, the reader checks access on each request and provides no way to send a book to someone else. Each account can register up to 3 devices. To add a fourth, the buyer must first remove one.

Our messaging rules allow only family messages in the Family Hub, encouragement from Dustin to children and Church Groups. In Church Groups, children’s ministers address families and give children challenges. We prohibit private one-to-one messages between an unrelated adult and a child.

Club subscriptions are currently taken down and not sold in the app. Book sales run through the Dustin Courageous store.

## Store answers for review

The bundle does not name the stores. These drafts cover the Apple App Store and Google Play. Store age bands are form choices. The audience remains children ages 4 to 10. The public help sites were inaccessible from the Cloud workspace. Confirm the current fields and the release build before signing.

### Apple App Store Connect

| Field | Proposed answer |
|---|---|
| Made for Kids | Yes. The app is designed for children. |
| Kids category age band | Hold for David. Apple asks for a primary band. The audience spans all three. The bundle does not identify a primary band. |
| Age rating | Use Apple’s calculated rating after completing the content questions for the release build. |
| Cartoon or fantasy violence | Disclose the illustrated defeat of the devil. Book One shows him fallen and under a boot. Check frequency against the full books, games and challenges. |
| Horror or fear themes | We exclude horror and fear as entertainment. The stories address fear through faith. Review the scenes against the form’s definition before choosing a frequency. |
| Parental controls and age assurance | Club has a guardian PIN for locked Kid View. Age verification and a gate on every external link remain unproven. |
| Messaging and chat | Disclose enabled family and group communication. Include the limits in the declaration. Confirm senders, recipients and reply rights in the release build. |
| User-generated content | Check whether adults or children can share original text, images or other material. Messaging policy alone cannot settle this field. |
| Unrestricted web access | The preview reader has no general browser. Check Club activity destinations and any embedded browser before answering. |
| Advertising, tracking and privacy | Hold for a check of the shipped software libraries, network traffic, account data and privacy policy. |
| Purchases and external links | Club subscriptions are down. Books are sold through the Dustin Courageous store. Confirm the release payment flow and disclose actual destinations and adult checks to App Review. |

[Apple age ratings](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/) · [Kids category and review rules](https://developer.apple.com/app-store/review/guidelines/#kids-category)

### Google Play Console

| Field | Proposed answer |
|---|---|
| Target audience and content | Select the first three child groups that overlap ages 4 to 10. Leave the remaining groups unchecked. Adults supervise and purchase. |
| Designed to appeal to children | Yes. The books, coloring activities, games and challenges are made for children. |
| Families policy | Treat the app as child-directed. Confirm compliance against the release build before attesting. |
| Ads | Hold for verification of the app, third-party software and content. If ads are present, check provider eligibility and settings for children. |
| App access | Restricted. Reviewers will need an approved working account with access to the relevant books and Club activities. Supply credentials only through the console when authorized. |
| Social and communication features | Declare enabled family and group communication. Explain the three permitted channels and the ban on private messages between an unrelated adult and a child. Verify supervision, recipient restrictions, reporting and blocking before certifying them. |
| Personal information and Data safety | Check adult account details, child profiles, registered devices, reading progress, messaging and third-party data. Confirm collection, sharing, retention, deletion and security from the release configuration. |
| Content rating | Disclose the cartoon scenes described above. Verify frequency, interaction, external links and purchases before completing the questionnaire. |
| Monetization and purchases | Club subscriptions are not sold in the app. Book sales run through the Dustin Courageous store. Confirm each release link and what it sells. |
| Privacy policy and account deletion | Verify the published policy URL and test the account deletion paths before entering them. |

[Google Play target audience and content](https://support.google.com/googleplay/android-developer/answer/9285070) · [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335)

## Commerce link-out finding

**The Dec 16 audit’s ungated e-reader commerce link-out risk remains open.** The bundle names the risk. The audited screen and release build were unavailable. No commerce behavior changed.

- In [PR #13’s library](https://github.com/eaglevisiondigital/dustincourageous/blob/77c20db/scripts/reader-preview/app.mjs#L109-L157), the sample Book One purchase button has no adult challenge. It posts to the same app’s `/api/reader`. The [server](https://github.com/eaglevisiondigital/dustincourageous/blob/77c20db/scripts/reader-server/handler.mjs#L64-L107) records a test grant only in sample mode. This path takes no payment and opens no external store. The preview displays plan amounts even though it offers no subscription checkout.
- In the [Club app](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/App.tsx#L648-L662), a join route can open Kid View without setting the lock. [Leaving locked Kid View requires the guardian PIN. When unlocked, the Family Hub button switches views directly.](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/App.tsx#L801-L820) The [Family Hub Store](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/components/FamilyStore.tsx#L341-L396) checks provider readiness, requests an order and sends the browser to a hosted checkout URL if the request succeeds. The component does not request another PIN at that point. Live provider status remains unverified. [Club membership cards](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/components/PaidMembershipTiers.tsx) still display plan amounts and say enrollment is closed.
- [Club activities](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/components/ActivitiesHub.tsx#L137-L151) can open a [content-supplied HTTPS address](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/lib/activityActions.ts#L4-L11) without an adult prompt in that handler. Whether a current activity points to commerce remains unproven.
- The public site [configures Square](https://github.com/eaglevisiondigital/dustincourageous/blob/8ad84a1/netlify.toml#L1-L7). Its [order dialog](https://github.com/eaglevisiondigital/dustincourageous/blob/8ad84a1/assets/js/order-notify.js#L19-L76) offers a direct link and continues to the destination after the optional notification form. That dialog does not verify adult status.

DT and David should review the release build from a child’s session. Check unlocked entry, book and activity links, QR destinations and Family Hub checkout. Record where each path leads, what it sells and whether an adult must act before leaving the app.

## Claim record

| Statement | Basis and limit |
|---|---|
| Audience, supervising adults, content rules, prayer opening, messaging limits, sales state | Dec 20 groundwork bundle, standing rules and workstream 3. These product facts and rules do not establish live state across every screen. |
| Books and Club activities | [PR #13](https://github.com/eaglevisiondigital/dustincourageous/blob/77c20db/docs/reader-preview.md) contains eight Book One selections. Book Two appears in the library without a readable edition. Club has [challenges](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/App.tsx), [games](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/components/ActivitiesHub.tsx) and [verse and prayer displays](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/components/Bookshelf.tsx#L590-L622). These branches do not establish a combined release. |
| Accounts, sharing and devices | [Reader authorization](https://github.com/eaglevisiondigital/dustincourageous/blob/77c20db/scripts/reader-server/handler.mjs#L100-L118) and [registration checks](https://github.com/eaglevisiondigital/dustincourageous/blob/77c20db/scripts/reader-server/accounts.mjs#L92-L111) apply to the preview. Browser profiles count as devices. Access checks cannot prevent screenshots or all credential sharing. |
| Messaging enforcement | The three channels are policy. No release test established that every channel exists or that all unauthorized private messages are blocked. |
| Sign-off | Current console questions, privacy disclosures, live payment status and content rating remain unverified. I used the writing rules in the bundle. The separate SOUL.md was unavailable. |
