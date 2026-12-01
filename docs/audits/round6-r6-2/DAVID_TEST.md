# David’s Adventure Club test

Use the Walker Family QA household and Sally’s profile with your existing adult account. Test on desktop and a phone and use the games in practice mode.

1. Open [draft PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) in your signed-in browser and record the full head SHA from its latest commit. Open the [PR #2 Club Deploy Preview](https://deploy-preview-2--dustincourageous.netlify.app/) from the PR’s Netlify check. Confirm the preview deployment details list the same SHA before signing in. If you cannot open the preview or verify the match, record what stopped you and use the exact PR checkout below.

2. On the Club sign-in screen, fill in **Email** and **Password** for your existing adult account, then choose **Sign In**. In Family Hub, choose **View Adventure** on Sally’s card. Choose **Lock Kid View** if it is offered and confirm the header offers **Unlock Family Hub**. The separate **Kid View Locked** label appears on desktop. Use your existing Family PIN in the app when the walkthrough returns to Family Hub.
3. Walk the following surfaces in order. The approved kid shell has a deep navy background, five top navigation tabs, and a left adventurer rail with signpost art on desktop. Confirm the active tab and selected child track your navigation. On the phone, confirm the normal route fits the viewport and interactive controls remain reachable.

| Surface | Pass condition |
| --- | --- |
| 1. Adventure Home | The “Hey, Sally!” hero leads into Continue Adventure, Power Verse, the four Today's Adventures tiles, the five-stat row, More Courage Challenges and the 1 John 4:4 Identity Connection. |
| 2. Bible Basecamp | “Truth for Sally” shows 2 Timothy 1:7 (KJV) exactly as approved, with **What it means**, **Say It**, **Live It** and **Give It Away**, and the practice and memorization actions. |
| 3. My Books | Sally’s Bookshelf shows The No-Fear Secret™ and seven required steps with their existing actions, XP and completion states. |
| 4. Activities Center | Scripture Scramble, Courage Missions, Picture Puzzle and Coloring Headquarters retain their approved tiles and Scripture Scramble difficulty and Puzzle size selectors. |
| 5. Scripture Scramble | Choose a difficulty and select **Start Scrambling**. The opened game panel is navy, its text and tiles are readable, and practice feedback works when you place a tile and check the verse. |
| 6. Picture Puzzle | Pick a size and select **Start Puzzle**. The opened game panel is navy, selecting two pieces swaps them, and any wide board scroll stays inside the puzzle panel on a phone. |
| 7. Trophy Room | Sally’s level progress, Weekly Wins, Lifetime and Consistency cards, Weekly Streaks, Lifetime Achievements and Next Badges use the approved layout and saved state. |
| 8. Family Hub | Choose **Unlock Family Hub**, enter the existing Family PIN and open Family Overview, Sally’s child detail and Membership & Settings. The Walker Family and Sally labels, progress, rewards and notices remain readable on navy. The parent header includes **Lock Kid View**, **Family Hub** and **Sign Out**. |

4. From Family Hub, open **Membership & Settings**. Confirm Child $9.99, Family $19.99 and Ministry or homeschool $49.00 are each listed per month and the page says paid enrollment has yet to open. Then confirm **Store** shows the locked returns policy in a cart containing a product and **Membership & Settings → Orders & fulfillment** shows the same policy. Keep payment gated.

## Run the exact candidate locally if needed

Use Node 24 and the public frontend configuration approved for QA:

```sh
git clone https://github.com/eaglevisiondigital/dustincourageous.git
cd dustincourageous
git fetch origin refs/pull/2/head
git switch --detach FETCH_HEAD
git rev-parse HEAD
cd club-app
cp .env.example .env.local
npm ci --ignore-scripts
npm run dev
```

Confirm `git rev-parse HEAD` matches the PR SHA you recorded. Open the Vite local URL it prints, usually `http://localhost:5173/`. If QA uses a different Supabase URL or frontend publishable key, fill in the approved public values in `.env.local`. Use a phone through your approved local test setup or record the browser’s emulated phone viewport.

## Report back

Include the URL and SHA tested, desktop and phone browser, and one line per surface such as `Picture Puzzle — Pass` or `Family Hub — Note: [what happened and how to reproduce it]`. If access blocks a check, record where it stopped. Attach screenshots for notes where they help. Include a line for the Store cart, Orders & fulfillment and the tier cards. Give the merge word separately after you’ve reviewed the notes.

Round 12 engineering evidence uses an isolated synthetic adult account and household on the exact Club code. Complete the signed-in acceptance with your existing approved QA account before giving the merge word.
