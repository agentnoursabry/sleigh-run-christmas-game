# 🎅 Sleigh Run: a Christmas game for your team

![Sleigh Run](screenshots/cover.jpg)

Santa's sleigh is in the garage, so the presents are going by van. **Draw a road in the snow, hit GO, and get every present to the tree.**

Sleigh Run is a free, open-source Christmas game you can put your company's name and logo on, then share with your team. There's a shared leaderboard and an optional live **Christmas Market** where colleagues drive around, chat and throw snowballs at each other.

**No coding needed.** Everything below is clicking and copy-pasting, and it all runs on free services.

![Start screen](screenshots/start.jpg)

| Draw the road | Win the delivery | The Christmas Market |
|---|---|---|
| ![Gameplay](screenshots/game.jpg) | ![Winning](screenshots/win.jpg) | ![Market](screenshots/market.jpg) |

---

## ✨ What's in it

- **10 deliveries** that get harder as you go: hot coal, blizzards where you can't draw, candy-cane trampolines and a frozen engine.
- **3 stars per level:** deliver the parcel, collect every present, and use less snow than the gold mark.
- **Santa's Wishes 🎁:** get 3 stars on a level to unwrap a funny wish. Collect all 10 for a 🌟 Golden Star by your name.
- **7 sleighs to choose from,** each with its own driver: Santa, a reindeer, a melting snowman, a penguin, a gingerbread man, an exhausted elf and a very sad Brussels sprout.
- **Shared leaderboard 🏆:** a podium for the top 3, plus alerts when someone overtakes you.
- **Your branding:** your company name, logo and colours.
- **Christmas Market (optional):** a live lobby with chat bubbles, snowball fights ❄️, a golden bauble hunt ✨, emotes, Comet the chatty reindeer and optional *Jingle Bells*.
- **Phone and laptop:** works on both, and progress follows your name between devices.

---

## 🚀 Make it yours in 5 steps

| Step | What you get | Time | Needed? |
|---|---|---|---|
| [1. Get your own copy](#step-1--get-your-own-copy) | The game files in your GitHub account | 2 min | ✅ Yes |
| [2. Put it online](#step-2--put-it-online) | A link anyone can open | 2 min | ✅ Yes |
| [3. Add your branding](#step-3--add-your-branding) | Your name, logo and colours | 5 min | Optional |
| [4. Turn on the shared leaderboard](#step-4--turn-on-the-shared-leaderboard) | Everyone competes on one board, via **Microsoft 365** or **Google Sheets** | 5–20 min | Recommended |
| [5. Turn on the Christmas Market](#step-5--turn-on-the-christmas-market-live-lobby) | Live lobby with chat and snowballs | 10 min | Optional |

> 💡 **All your settings live in one file: `config.js`.** You never need to touch the other files.

---

### Step 1 · Get your own copy

1. Sign in to **[github.com](https://github.com)**. If you don't have an account, click **Sign up**; it's free.
2. Come back to this page and click **Fork** (top right).
3. Under *Repository name*, type a name such as `christmas-game`. This becomes part of your link.
4. Click **Create fork**.

You now have your own copy of the game.

---

### Step 2 · Put it online

1. In **your** copy, click **⚙ Settings** (top menu of the repo).
2. In the left menu, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **`main`**, then **`/ (root)`**, and click **Save**.
5. Wait 1–2 minutes, then refresh the page. Your link appears at the top:

   `https://YOUR-USERNAME.github.io/christmas-game/`

Open it. The game works straight away. 🎉

> ⚠️ **Got an error mentioning `/docs`?** The folder dropdown was set to `/docs`. Change it to `/ (root)` and click Save again.

---

### Step 3 · Add your branding

**3a. Name and colours**

1. In your repo, click the file **`config.js`**.
2. Click the **pencil ✏️ icon** (top right of the file) to edit it.
3. Find the **YOUR BRANDING** section and fill it in, for example:

   ```js
   window.SLEIGH_BRAND = {
     name: "Acme Ltd",
     logo: "",
     title: "Sleigh Run",
     colors: {
       dark:   "#1f2937",
       accent: "#0f766e",
       gold:   "#f2c14e"
     }
   };
   ```
   - **name:** your company or team. It appears in the title, on the vans, the Depot and the market.
   - **title:** the game's name. Keep "Sleigh Run" or make up your own.
   - **colors:** hex codes. `dark` is the background, `accent` is the buttons and main van, `gold` is the stars. To find your brand's codes, search "hex colour picker" or ask your marketing team.
4. Click **Commit changes…**, then **Commit changes** again.

**3b. Your logo**

1. Prepare your logo as a **PNG file**, ideally a **white logo on a transparent background**. It sits on dark blue and on the red vans, so a white version reads best.
2. Name it `logo.png`.
3. In your repo's main page, click **Add file → Upload files**, drag in `logo.png` and click **Commit changes**.
4. Edit `config.js` again and set:
   ```js
   logo: "logo.png",
   ```
5. Commit.

About a minute later your logo appears in the header, on the sign-in screen, on the side of every van and on the Depot.

> 💡 No logo? Leave `logo: ""` and your company name is written on the vans instead.

---

### Step 4 · Turn on the shared leaderboard

Without this step, each player only sees their own scores. With it, everyone in your team competes on **one shared leaderboard**.

**There are two ways to connect a shared leaderboard. Pick the one that matches the tools your company already uses:**

| | **Option A: Microsoft 365** | **Option B: Google Sheet** |
|---|---|---|
| Best for | Companies on Microsoft 365 (Outlook, Teams, SharePoint) | Anyone with a Google account. The quickest option. |
| Scores are kept in | A **SharePoint list** you own | A **Google Sheet** you own |
| What you build | 1 SharePoint list + 2 Power Automate flows | 1 Google Sheet + 1 pasted script |
| Licence needed | **Power Automate Premium** (the HTTP trigger is a premium feature) | None. Free. |
| Time | ~15–20 minutes | ~5 minutes |
| Jump to | [Option A ↓](#option-a--microsoft-365-sharepoint-list--power-automate) | [Option B ↓](#option-b--google-sheet) |

> 💡 Not sure whether you have Power Automate Premium? Try Option A, step A2. If the trigger shows a **Premium** badge and won't let you save, use Option B, or ask your IT team.

---

#### Option A · Microsoft 365 (SharePoint list + Power Automate)

You'll build three things:

- **A SharePoint list** that stores the scores.
- **Flow 1, "Get scores":** the game calls it to *read* the leaderboard.
- **Flow 2, "Save score":** the game calls it to *save* a player's progress.

##### A1. Create the SharePoint list

1. Open a SharePoint site you can edit (e.g. your team site), such as `https://yourcompany.sharepoint.com/sites/YourTeam`.
2. Click **+ New → List → Blank list**.
3. **Name:** `Sleigh Run Scores` → **Create**.
4. You'll see one column called **Title**. **Leave it as it is**; it stores each player's ID.
5. Click **+ Add column** and add these five columns, one at a time. For each, choose the type, type the name exactly as shown (capitals matter, no spaces) and click **Save**:

   | # | Column type | Column name |
   |---|---|---|
   | 1 | **Single line of text** | `PlayerName` |
   | 2 | **Number** | `Total` |
   | 3 | **Number** | `Stars` |
   | 4 | **Number** | `Done` |
   | 5 | **Multiple lines of text** | `Progress` |

6. For **Progress** only: before saving, open **More options** and make sure **Use enhanced rich text** is **off** (plain text).
7. Keep this browser tab open. You'll need the site's address in a moment.

> ✅ **Check:** your list has six columns: Title, PlayerName, Total, Stars, Done, Progress.

##### A2. Flow 1: "Get scores" (reads the leaderboard)

1. Go to **[make.powerautomate.com](https://make.powerautomate.com)** and sign in with your work account.
2. In the left menu, click **+ Create → Instant cloud flow**.
3. **Flow name:** `Sleigh Run – Get scores`.
4. In the trigger list, search **`HTTP request`**, select **When an HTTP request is received** and click **Create**.
5. Click the trigger box to open its settings:
   - **Who can trigger the flow?** → **Anyone**
   - **Method** → **GET**. If you don't see Method, click **Show advanced options** / **Advanced parameters**.
   - Leave *Request Body JSON Schema* and *Relative path* **empty**.
6. Click **+ New step** (or the **+** under the trigger → *Add an action*), search **`Get items`** and choose **SharePoint – Get items**:
   - **Site Address:** click the box and **pick your site from the dropdown**. If it isn't listed, choose *Enter custom value* and paste the site address only, ending at the site name (e.g. `https://yourcompany.sharepoint.com/sites/YourTeam`). Don't paste your game's link here.
   - **List Name:** pick **Sleigh Run Scores** from the dropdown.
   - Open **Show advanced options** / **Advanced parameters**, then:
     - **Order By:** `Total desc`
     - **Top Count:** `200`
7. Add another action. Search **`Select`** and choose **Data Operation – Select**:
   - **From:** click the box, open the **⚡ dynamic content** list and choose **value** (from *Get items*). It may be shown as `body/value`.
   - **Map:** you'll see two columns, *Enter key* and *Enter value*. Add **six rows**. In each row, type the key on the left exactly as shown. For the value, click the right-hand box, open the **Expression** tab (the **fx** icon in the new designer), paste the expression and click **OK** / **Add**:

     | Key (type it) | Value (paste into the **Expression** tab) |
     |---|---|
     | `id` | `item()?['Title']` |
     | `name` | `item()?['PlayerName']` |
     | `total` | `item()?['Total']` |
     | `stars` | `item()?['Stars']` |
     | `done` | `item()?['Done']` |
     | `progress` | `item()?['Progress']` |

     ⚠️ The values must go in through the **Expression** tab. If you just type `PlayerName` as text, every player will show up named "PlayerName".
8. Add another action. Search **`Response`** and choose **Request – Response**:
   - **Status Code:** `200`
   - **Headers:** add two rows:
     - `Access-Control-Allow-Origin` → `*`
     - `Content-Type` → `application/json`
   - **Body:** open the **⚡ dynamic content** list and choose **Output** (from *Select*).
9. Click **Save** (top right).
10. Click the **trigger box** again. It now shows an **HTTP URL** (labelled "HTTP POST URL" in some versions; that's fine, it still works with GET). Click **📋 copy** and paste it somewhere safe. This is your **Get scores URL**.

> ✅ **Test:** paste the Get scores URL into a new browser tab and press Enter. You should see `[]`, an empty leaderboard. If you see an error, check the trigger says **Anyone** and **GET**.

##### A3. Flow 2: "Save score" (saves a player's progress)

1. **+ Create → Instant cloud flow** → name it `Sleigh Run – Save score` → trigger **When an HTTP request is received** → **Create**.
2. Trigger settings: **Who can trigger the flow?** → **Anyone**. **Method** → **GET**. Everything else empty.
3. **Add action → SharePoint – Get items:**
   - **Site Address** and **List Name:** the same as in Flow 1.
   - **Advanced parameters:**
     - **Filter Query:** paste this exactly:
       ```
       Title eq '@{triggerOutputs()?['queries']?['id']}'
       ```
     - **Top Count:** `1`

   *This looks up whether the player already has a row.*
4. **Add action → Control – Condition:**
   - **Left box:** open the **Expression** tab and paste:
     ```
     length(body('Get_items')?['value'])
     ```
   - **Middle dropdown:** **is equal to**
   - **Right box:** type `0`

   *This asks: is this a new player?*
5. Inside the **True / If yes** box: **Add action → SharePoint – Create item**. Choose the same **Site Address** and **List Name**. Then fill each field below through the **Expression** tab:

   | Field | Expression |
   |---|---|
   | **Title** | `triggerOutputs()?['queries']?['id']` |
   | **PlayerName** | `triggerOutputs()?['queries']?['name']` |
   | **Total** | `int(triggerOutputs()?['queries']?['total'])` |
   | **Stars** | `int(triggerOutputs()?['queries']?['stars'])` |
   | **Done** | `int(triggerOutputs()?['queries']?['done'])` |
   | **Progress** | `triggerOutputs()?['queries']?['progress']` |

   *A new player gets a new row.*
6. Inside the **False / If no** box: **Add action → SharePoint – Update item**. Choose the same **Site Address** and **List Name**, then fill in (Expression tab):

   | Field | Expression |
   |---|---|
   | **Id** | `first(body('Get_items')?['value'])?['ID']` |
   | **Title** | `triggerOutputs()?['queries']?['id']` |
   | **PlayerName** | `triggerOutputs()?['queries']?['name']` |
   | **Total** | `max(int(triggerOutputs()?['queries']?['total']), int(coalesce(first(body('Get_items')?['value'])?['Total'], 0)))` |
   | **Stars** | `max(int(triggerOutputs()?['queries']?['stars']), int(coalesce(first(body('Get_items')?['value'])?['Stars'], 0)))` |
   | **Done** | `max(int(triggerOutputs()?['queries']?['done']), int(coalesce(first(body('Get_items')?['value'])?['Done'], 0)))` |
   | **Progress** | `triggerOutputs()?['queries']?['progress']` |

   *A returning player's row is updated. The `max(...)` means a score can never go down.*
7. Now click the **+ below the whole Condition**, outside both the Yes and No boxes, and **add action → Request – Response**:
   - **Status Code:** `200`
   - **Headers:** `Access-Control-Allow-Origin` → `*`
   - **Body:** `{"ok": true}`

   *The response must sit after the Condition, so new and returning players both get a reply.*
8. **Save**, open the trigger, and **copy its HTTP URL**. This is your **Save score URL**.

> ⚠️ If your *Get items* step is called something else (e.g. "Get items 2"), change `'Get_items'` in the expressions to match, with spaces as underscores: `'Get_items_2'`.

##### A4. Connect both flows to the game

1. In your GitHub repo, click **`config.js`** → **✏️ edit**.
2. Paste the two URLs between the quotes:
   ```js
   window.SLEIGH_SCORES_URL = "PASTE YOUR GET SCORES URL HERE";
   window.SLEIGH_SAVE_URL = "PASTE YOUR SAVE SCORE URL HERE";
   ```
3. **Commit changes**, wait a minute, open your game and finish level 1.
4. ✅ A row with your name appears in the **Sleigh Run Scores** list, and the game's **Leaderboard** tab says *"Team leaderboard — refreshes every 20 seconds"*.

> 🔧 **Admin note:** some companies block "Anyone" HTTP triggers. If you can't choose **Anyone**, ask your Power Platform admin, or use Option B.

---

#### Option B · Google Sheet

You'll create a Google Sheet and paste one ready-made script into it. Free, with any Google account.

1. Go to **[sheets.new](https://sheets.new)** to create a blank Google Sheet. Name it `Sleigh Run scores`.
2. In the top menu, click **Extensions → Apps Script**.
3. Delete the code that's there. Open the file **`leaderboard-google-sheet.gs`** from this repo, copy **all** of it and paste it in.
4. Click the **💾 save** icon.
5. Click **Deploy → New deployment**.
6. Click the **⚙ gear** next to *Select type* and choose **Web app**.
7. Set:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`. This is important, or other players can't save scores.
8. Click **Deploy**, then **Authorize access**, and choose your Google account.
   - If you see **"Google hasn't verified this app"**, click **Advanced → Go to (project name) (unsafe) → Allow**. It's your own script, so this is expected.
9. Copy the **Web app URL**. It ends in `/exec`.
10. ✅ **Test:** paste that URL into a new browser tab. You should see `[]`, an empty leaderboard.
11. In GitHub, edit **`config.js`** and paste the URL into the first line, leaving the second empty:
    ```js
    window.SLEIGH_SCORES_URL = "https://script.google.com/macros/s/XXXXXXXX/exec";
    window.SLEIGH_SAVE_URL = "";
    ```
12. **Commit**. A minute later, play a level and check the **Leaderboard** tab. A **Scores** tab also appears in your Google Sheet.

> 🔁 **Changed the script later?** Use **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. That keeps the same URL. A *new* deployment creates a new URL.

---

### Step 5 · Turn on the Christmas Market (live lobby)

The market is a live place where everyone online drives their sleighs around, chats with speech bubbles, throws snowballs and hunts golden baubles. To play, you drive into the **Delivery Depot**. It uses **Firebase**, Google's free real-time database.

1. Go to **[console.firebase.google.com](https://console.firebase.google.com)** and sign in with a Google account.
2. Click **Create a project** (or **Add project**). Name it e.g. `christmas-game`. Turn **Google Analytics off**, then click **Create project**.
3. In the left menu, open **Build → Realtime Database** and click **Create Database**.
   - **Location:** pick the one closest to your team (e.g. *Belgium (europe-west1)* for Europe, *United States (us-central1)* for the US).
   - Choose **Start in locked mode**, then click **Enable**.
4. Open the **Rules** tab, delete everything, paste the rules below and click **Publish**:

   ```json
   {
     "rules": {
       "lobby": {
         "players": {
           ".read": true,
           "$pid": {
             ".write": true,
             ".validate": "newData.hasChildren(['n','x','y']) && newData.child('n').isString() && newData.child('n').val().length <= 20 && newData.child('x').isNumber() && newData.child('y').isNumber() && (!newData.child('m').exists() || (newData.child('m').isString() && newData.child('m').val().length <= 80))"
           }
         }
       }
     }
   }
   ```

5. Click the **🏠 Project Overview** at the top left, then the **`</>`** (Web) icon. Give it a nickname (e.g. `game`) and click **Register app**.
6. Firebase shows some code containing `const firebaseConfig = { ... };`. Copy **just the part from `{` to `}`**.
   - ✅ Check it contains a **`databaseURL`** line. If it doesn't, copy the URL shown at the top of the *Realtime Database* page and add it yourself: `databaseURL: "https://....firebasedatabase.app",`
7. In GitHub, edit **`config.js`** and replace `window.SLEIGH_FIREBASE = null;` with your config:

   ```js
   window.SLEIGH_FIREBASE = {
     apiKey: "AIza....",
     authDomain: "christmas-game.firebaseapp.com",
     databaseURL: "https://christmas-game-default-rtdb.europe-west1.firebasedatabase.app",
     projectId: "christmas-game",
     appId: "1:1234567890:web:abcdef"
   };
   ```
8. Commit. A minute later, players land in the market after typing their name. 🎄

> 💬 **Sharing the link publicly** (e.g. on social media) rather than just with your team? Set `window.SLEIGH_MARKET_CHAT = false;` in `config.js`. Players can still drive around, throw snowballs, send emotes and hunt baubles, but nobody can type messages.

> 🔐 **Is it OK that the `apiKey` is public?** Yes. Firebase web keys are meant to be public; the **rules** you pasted in step 4 are what protect the database.
>
> The free plan allows **100 players online at the same time**. Nothing is stored long-term: players disappear when they close the page, and chat only lives in speech bubbles.

---

### Step 6 · Share it with your team 🎉

Send your link (`https://YOUR-USERNAME.github.io/christmas-game/`) by email, Teams, Slack or WhatsApp. Here's a message you can copy:

> 🎄 I've set up a little Christmas game for us! Draw a road, get the van to the tree, and collect the presents. There are 10 levels, a team leaderboard and Santa's Wishes for 3-star runs. Play on your phone or laptop: **[your link]**. Who's going to be top elf? 👑

---

## 🎮 How to play (for your players)

| | |
|---|---|
| ✏️ **Draw** | Drag to draw a road in snow from the van to the tree. Snow is limited; watch the bar at the top. |
| ▶️ **GO** | The van drives along your road. Crashed or stuck? Fix the road and try again. |
| ⭐⭐⭐ | Deliver it, collect every 🎁 present, and use less snow than the gold mark. |
| 🎁 **Wishes** | Every 3-star level unwraps one of Santa's Wishes. All 10 gives you a 🌟 Golden Star. |
| 📱 **Phones** | The game turns sideways to fill the screen. |
| 🔁 **Devices** | Type the **same name** on another device and your progress follows you. |
| 🎄 **Market** | Arrow keys/WASD or the joystick to drive. **Space/❄** throws snowballs, **1–6/😀** emotes, **Enter/💬** chats, **M** music. Drive into the Depot to play. |
| ⌨️ **Keys in game** | **Space** = GO, **Z** = undo, **R** = retry. |

---

## 🛠 Running your game

| I want to… | Do this |
|---|---|
| **Reset the leaderboard** | Microsoft: delete the items in the SharePoint list. Google: delete the rows in the **Scores** tab. |
| **Remove a player** | Delete their row or item. |
| **Check what the leaderboard is receiving** | Open your game link with **`#debug`** on the end (e.g. `.../christmas-game/#debug`) and open the Leaderboard tab. |
| **Turn the market off again** | Set `window.SLEIGH_FIREBASE = null;` in `config.js`. |

### Troubleshooting

| Problem | Fix |
|---|---|
| **404 page** after setup | Check the files sit at the top of the repo (you should see `index.html` on the main page, not inside a folder), and that Pages uses `main` / `/ (root)`. |
| **"No such file or directory … /docs"** | Settings → Pages → change the folder to `/ (root)`. |
| **My changes don't show** | GitHub caches files for up to 10 minutes. Wait, then hard-refresh (Ctrl+Shift+R / Cmd+Shift+R) or try a private window. |
| **Leaderboard is empty / only shows me** | Open your Google `/exec` URL or "Get scores" flow URL in a browser. You should see `[...]`. If you see an error or a sign-in page, check **Who has access: Anyone** (Google) or **Who can trigger: Anyone** (Microsoft). |
| **Players show as "PlayerName"** (Microsoft) | In the **Select** step, the values were typed as text. Re-enter them in the **Expression** tab (`item()?['PlayerName']` etc.). |
| **Leaderboard blocked by the browser** (Microsoft) | Both **Response** steps need the header `Access-Control-Allow-Origin` = `*`. |
| **Market says "Couldn't reach the market"** | Check the Firebase config was pasted correctly (with `databaseURL`) and the Rules were **Published**. Some strict company networks block Firebase; try on mobile data to confirm. |

---

## 🎨 Going further (optional, light editing)

All of these are plain text in **`game.js`**. Search for the word in bold to find them:

- **Santa's Wishes:** search **`var WISHES`** and edit the 10 lines of text.
- **The 7 sleighs:** search **`var VANS`**. Change names, funny one-liners and colours (`body`, `band`).
- **Comet the reindeer's lines:** search **`var COMET`**.
- **Market stalls:** search **`var STALLS`** to rename *Hot Chocolate*, *Mince Pies* and the rest.
- **Levels:** they live in **`core.js`** (`var LEVELS`). Each level lists its start, goal, ink (snow), blocks, hazards and presents. Change one value at a time and test.

---

## 🔒 Privacy and fair play

- Players only type a **first name or nickname**. No accounts and no emails.
- Your scores live in **your** Google Sheet or SharePoint list, and the market in **your** Firebase project. Nothing goes to the author of this game.
- Anyone with your link can play and appear on the board. Share the link inside your company only if you want to keep it in-house.
- Chat is limited to 80 characters and rate-limited, but **not filtered**. Remind people it's a work-friendly space. 😇
- Anyone who types the same name plays as that person. It's a friendly game, not a vault.

---

## 📄 License and credits

- Code: [MIT License](LICENSE). Free to use, change and share, including at work.
- All graphics are drawn in code; there are no image assets other than your own logo.
- Fonts: [Lilita One](https://fonts.google.com/specimen/Lilita+One) and [Fredoka](https://fonts.google.com/specimen/Fredoka), both under the SIL Open Font License (included in `fonts/`).
- *Jingle Bells* (James Lord Pierpont, 1857) is in the public domain.
- Built with plain HTML and JavaScript. No frameworks, no build step.

Merry Christmas, and happy delivering! 🎅🛷
