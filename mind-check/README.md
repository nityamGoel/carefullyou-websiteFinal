# Shooter Mind Check · Carefully You

Start with SETUP-GUIDE.md. Files: index.html (the quiz), config.js (your settings), google-sheet-script.gs (Google Sheet script), ANTIGRAVITY-PROMPT.md (prompt for the agent).

# Setup guide

Everything a visitor types on the first screen (name, mobile, city, gender, age group, consent) and their quiz results go into a Google Sheet. You can download that sheet as Excel any time.

Total time: about 15 minutes. Cost: free.

---

## Part A · Put the quiz on your website (Antigravity)

1. Unzip `mind-check-for-website.zip`. You get a folder called `mind-check`.
2. Drag the `mind-check` folder into your website project in Antigravity, at the top level, next to your main `index.html`.
3. Open `ANTIGRAVITY-PROMPT.md`, copy the prompt, and paste it into the Antigravity agent. It will place the folder correctly, add a "Shooter Mind Check" button to your site, test it and push to GitHub.
4. After it deploys, open **https://carefullyou.com/mind-check/** to check it.

> If your live site is published from Framer rather than from GitHub: turn on GitHub Pages for the repo (Settings → Pages → Deploy from branch → main), then in Framer add an **Embed** pointing to the GitHub Pages address `.../mind-check/`, or a button that links to it.

---

## Part B · Collect every entry in a Google Sheet

### Step 1 · Create the sheet
1. Go to **sheets.google.com** with your Carefully You Google account.
2. Click **Blank spreadsheet**. Name it **Shooter Mind Check entries**.

### Step 2 · Add the script
1. In the sheet, click **Extensions → Apps Script**. A new tab opens.
2. Delete everything in the editor.
3. Open `google-sheet-script.gs` from the folder, copy all of it, and paste it in.
4. Click the **Save** icon (or Ctrl/Cmd + S). Name the project **Mind Check**.

### Step 3 · Create the headings (one time)
1. At the top of the editor, in the function dropdown, choose **setup**.
2. Click **Run**.
3. Google asks for permission: **Review permissions → choose your account → Advanced → Go to Mind Check (unsafe) → Allow**. This message appears for every personal script; it's your own script.
4. Go back to the sheet. A tab called **Quiz entries** now has the column headings.

### Step 4 · Turn the script into a web link
1. In Apps Script, click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in:
   - Description: `Mind Check v1`
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, then **Authorize access** again if asked.
5. Copy the **Web app URL**. It ends in `/exec`.
6. Paste that URL into a new browser tab. You should see: *Carefully You quiz sheet is connected.*

### Step 5 · Connect the quiz to the sheet
1. Open `mind-check/config.js` in Antigravity.
2. Paste the URL between the quotes:
   ```js
   sheetUrl: "https://script.google.com/macros/s/AKfycb.../exec",
   ```
3. While you're there, set `bookingUrl` to your WhatsApp link if you want, e.g. `https://wa.me/919876543210`.
4. Save, commit and push (or ask the Antigravity agent: "commit and push config.js").

### Step 6 · Test it
1. Open https://carefullyou.com/mind-check/ and fill in the form with test details.
2. Check the sheet: a new row appears with Status **Started**.
3. Finish the quiz: the same row updates to **Completed** with the total, phase scores, biggest leak and all 10 answers.
4. Delete your test row.

### Step 7 · Get it as Excel
- In the sheet: **File → Download → Microsoft Excel (.xlsx)**.
- Or open the sheet in Excel online, or share it with your team.

---

## What each column means

| Column | Meaning |
|---|---|
| Session ID | One quiz attempt |
| Started / Completed | Date and time (India time) |
| Status | Started = filled the form; Completed = finished the quiz |
| Name, Mobile, City, Gender, Age group | What they entered |
| Consent | They ticked the consent box |
| Total /100 | Their score |
| Result | Their result in a few words, e.g. "A good base, but leaking points" |
| Result summary | One line to read before the consultation: score, result, strongest phase, biggest leak, suggested practice |
| Before the match / On the line / After the shot | Average shot in each phase, out of 10 |
| Biggest leak / Other leaks | What to talk about in the consultation |
| Q1–Q10 | Score and the answer they picked |
| Page | Which page they took it on |

Tip: rows with Status **Started** but no score are people who dropped off. They're warm leads for a WhatsApp follow-up.

---

## Already set up the sheet before? (adding the Result columns)
Paste the new `google-sheet-script.gs` over the old one, save, run **setup** once (it rewrites the headings), then **Deploy → Manage deployments → pencil → Version: New version → Deploy**. If the sheet already had real entries, move them to another tab first, because the columns after "Total /100" shift by two.

## If you change the script later
After editing the script, go to **Deploy → Manage deployments → pencil icon → Version: New version → Deploy**. The URL stays the same.

## Troubleshooting
- **No rows appear:** check `config.js` has the URL ending in `/exec`, and that "Who has access" is **Anyone**.
- **Mobile shows as a formula error:** it shouldn't; the script saves it as text.
- **Want to start fresh:** delete all rows under the headings; keep the heading row.

## Privacy
You're collecting names and phone numbers, sometimes of under-18s. Keep the sheet private (don't share it publicly), only use the data for results and Carefully You programs, and delete someone's row if they ask. The consent box and disclaimer on the page cover the basics; have someone check the wording for India and the UAE before launch.
