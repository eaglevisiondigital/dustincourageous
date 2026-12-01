# David’s Adventure Club test

Test the runtime at draft PR #2 head `dc98b4c7f205f32fe424b4bff7c2fb8888a20f04` on desktop and a phone. Use the Walker Family QA household and Sally’s profile with your existing adult account. Test game actions in practice mode.

1. Open the Netlify Deploy Preview linked from [draft PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) in your signed-in browser. The recorded Club route is [deploy-preview-1](https://deploy-preview-1--dustincourageous.netlify.app/), which Netlify last confirmed at `e44c16d`, before the navy games landed. In Netlify’s deploy details, verify that the deployed Club source matches the target SHA before recording a pass. If the link opens the older revision, record its SHA and use the exact candidate locally as shown below. The engineering workspace could read Netlify metadata but its proxy rejected the hosted page requests.
2. In the Club app choose **Sign In** and use the existing adult account email and password. In Family Hub select Sally via **View Adventure**, then choose **Lock Kid View** if it is offered. Keep your existing Family PIN handy to return to the family view.
3. Walk the following surfaces in order. The approved kid shell has a deep navy background, five top navigation tabs, and a left adventurer rail with signpost art on desktop. Confirm the active tab and selected child track your navigation. On the phone, confirm the normal route fits the viewport and interactive controls remain reachable.

| Surface | Pass condition |
| --- | --- |
| Adventure Home | The “Hey, Sally!” hero leads into Continue Adventure, Power Verse, the four Today's Adventures tiles, the five-stat row, More Courage Challenges and the 1 John 4:4 Identity Connection. |
| Bible Basecamp | “Truth for Sally” shows 2 Timothy 1:7 (KJV) exactly as approved, with What It Means, Say It, Live It and Give It Away, and the practice and memorization actions. |
| My Books | Sally’s Bookshelf shows The No-Fear Secret™ and seven required steps with their existing actions, XP and completion states. |
| Activities Center | Scripture Scramble, Courage Missions, Picture Puzzle and Coloring Headquarters retain their approved tiles and Scripture Scramble difficulty and Puzzle size selectors. |
| Scripture Scramble | Choose a difficulty and select **Start Scrambling**. The opened game panel is navy, its text and tiles are readable, and practice feedback works when you place a tile and check the verse. |
| Picture Puzzle | Pick a size and select **Start Puzzle**. The opened game panel is navy, selecting two pieces swaps them, and any wide board scroll stays inside the puzzle panel on a phone. |
| Trophy Room | Sally’s level progress, Weekly Wins, Lifetime and Consistency cards, Weekly Streaks, Lifetime Achievements and Next Badges use the approved layout and saved state. |
| Family Hub | Choose **Unlock Family Hub**, enter the existing Family PIN and open Family Overview, Sally’s child detail and Membership & Settings. The Walker Family and Sally labels, progress, rewards and notices remain readable on navy. The parent header includes **Lock Kid View**, **Family Hub** and **Sign Out**. |

## Run the exact candidate locally if needed

Use Node 24 and the normal public frontend configuration for your approved QA environment:

```sh
git clone https://github.com/eaglevisiondigital/dustincourageous.git
cd dustincourageous
git switch --detach dc98b4c7f205f32fe424b4bff7c2fb8888a20f04
cd club-app
cp .env.example .env.local
npm ci --ignore-scripts
npm run dev
```

Open the Vite local URL it prints, usually `http://localhost:5173/`. If the QA environment has a different public Supabase URL or publishable key, put those public values in `.env.local`. For narrower and touch layouts, use the browser device viewport or your approved local phone testing setup.

## Report back

Include the URL and SHA tested, desktop and phone browser, and one line per surface such as `Picture Puzzle — Pass` or `Family Hub — Note: [what happened and how to reproduce it]`. If access blocks a check, record where it stopped. Attach screenshots for notes where they help. Give the merge word separately after you’ve reviewed the notes.
