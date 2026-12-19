# MoneyWise: Pocket Money and Savings Tracker

A browser-based tracker that helps students record pocket money and spending, see where their money goes, and save towards a goal by a target date. Built for **IAIB 2026**.

- **Live app:** `PASTE YOUR GITHUB PAGES LINK HERE`
- **Explanation video:** `PASTE YOUR UNLISTED YOUTUBE / DRIVE LINK HERE`

No login, no sign-up, no server. All data is saved in the browser (`localStorage`). All sample data is fictional.

![MoneyWise dashboard on a laptop](screenshots/desktop-dashboard.png)

| Phone | Phone (dark theme) | Validation |
|-------|--------------------|------------|
| ![Phone](screenshots/mobile-dashboard.png) | ![Phone dark](screenshots/mobile-dark.png) | ![Validation](screenshots/mobile-validation.png) |

## The problem

Pocket money disappears quickly, and it is hard to save for something important without a clear picture of spending. MoneyWise gives a student one place to log money in and out, see which category eats the most, and know exactly how much to put aside each day to reach a dated goal.

**Example journey:** Kabir wants ₹2,000 for headphones by 31 January. He logs pocket money and expenses. MoneyWise shows his balance, spending by category and progress, and tells him: *"Save ₹55 a day to reach your goal in 20 days."*

## Features

### Six required features

| # | Feature | What it does |
|---|---------|--------------|
| F1 | **Add an entry** | Form with date, money in/out, category, amount (₹) and optional note. Rejects blank fields, negative, zero or non-numeric amounts, more than 2 decimals, amounts over ₹10,00,000, future dates, impossible dates (e.g. 31 Feb) and over-long notes. Errors appear next to the field. |
| F2 | **Saved history** | All records listed newest first. Saved in the browser's `localStorage`, so they survive refresh and reopening. Corrupted saved data is ignored safely. |
| F3 | **Edit and delete** | Every record can be edited or deleted (delete has an **Undo**). Totals, charts, goal progress, badges, tips and alerts all update immediately. |
| F4 | **Filter / search** | Search notes and categories, filter by type, category and a From/To date range, with quick presets (Last 7 days, This month, All time). Shows "Showing X of Y records" and the totals for the filtered set. |
| F5 | **Goal and dashboard** | Set a goal (name, target ₹, target date). Dashboard shows total received, total spent, balance, spent this week, a **donut chart of spending by category**, a **last 7 days bar chart**, and a **progress bar** with 25/50/75% marks. |
| F6 | **Smart alerts** | Recalculated on every change, see below. |

### Smart alerts

| Alert | How it is calculated |
|-------|---------------------|
| "Save ₹55 a day to reach your goal in 20 days." | `remaining = target − balance`, `days = target date − today`, `per day = ceil(remaining ÷ days)`. Handles goal reached, due today and date passed. *(uses dates)* |
| "Food and snacks are 45% of your spending." | `category spent ÷ total spent × 100`, rounded. Adds a hint when a category is 40% or more. |
| "You have not logged anything for 5 days." | Days since the latest entry; warns at 3 or more days. *(uses dates)* |
| "This week you spent ₹315 ... ₹85 more than the week before." | Last 7 days including today vs the 7 days before. *(uses dates)* |
| Negative balance, monthly budget warnings | Spent more than received; 80% and over 100% of the monthly budget. |

"This week" always means the last 7 days, including today and the 6 days before it.

### Bonus features

- **Monthly spending budget** with progress bar and alerts
- **No-spend streak**
- **Milestones and badges** (first entry, 10 entries, no-spend streaks, 25/50/75% of goal, goal reached, budget keeper)
- **Money coach**: practical tips worked out from the student's own entries, goal and budget (for example "You can spend about ₹8 a day for the rest of this month and stay within budget"). It is rule-based and runs entirely on the device; it does not call any AI service.
- Download history as **CSV**, **dark mode**, undo after delete

## Design and usability

- Works from 320px phones to wide laptops; no horizontal scrolling (checked at 320, 360, 390, 768 and 1280px)
- Phone layout puts the goal and alerts first, with a floating **+** button that jumps to the add form
- 44px+ touch targets, 16px inputs (no zoom on iPhone), proper labels, error messages linked to fields, keyboard focus outlines, ARIA labels on charts and progress bars
- Light and dark themes (follows the device setting, can be switched and is remembered)
- Respects "reduce motion"

## Tools, libraries and AI used

- **AI tool:** Claude (Anthropic), used to write and refine the code, tests and documentation
- **Libraries:** none. Plain HTML, CSS and JavaScript; both charts are hand-built SVG
- **Testing:** Node.js (logic tests), Playwright with Google Chrome (browser checks and screenshots)
- **Hosting:** GitHub Pages
- **Other tools:** `ADD ANYTHING ELSE YOU USED, e.g. VS Code, screen recorder`

## Project structure

```
index.html          page structure
css/style.css       design tokens, background, light/dark themes, responsive layout
js/logic.js         pure logic: validation, dates, totals, alerts, badges, tips (no DOM)
js/app.js           UI: forms, rendering, localStorage, charts
tests/logic.test.js automated tests for the logic (29 checks)
screenshots/        images used in this README
VIDEO_SCRIPT.md     script for the explanation video
```

Splitting calculation (`logic.js`) from display (`app.js`) means every rule can be tested without a browser.

## Run it

Open `index.html` in any browser. No build step.

Run the tests (needs Node.js, nothing to install):

```
node tests/logic.test.js
```

The tests include the two example alerts from the brief using fictional sample data.

## Deploy with GitHub Pages

1. Create a **public** repository and upload everything in this folder (keep the folder structure).
2. **Settings → Pages**, Source: *Deploy from a branch*, branch `main`, folder `/ (root)`, Save.
3. After a minute the app is live at `https://<your-username>.github.io/<repo-name>/`.
4. Open the link in a private/incognito window and on a phone to confirm it works without login. Keep it live until **27 December 2026**.

## Data and privacy

Everything stays in your browser. Nothing is sent anywhere, there are no accounts and no API keys or secrets in this repository. Use fictional data only. Clearing site data in the browser deletes the records; use **Download CSV** to keep a copy.

## Testing done

- 29 automated logic tests (dates, amount parsing, validation, totals, goal maths, alerts, filters, CSV)
- Browser run in Chrome at phone and laptop sizes: validation errors, add, persistence after reload, edit, delete and undo, goal progress, alert values, all filters, no horizontal scroll, no JavaScript errors

## Known limits

- Data is per browser and per device (no sync, by design: no account or server)
- Goal progress uses the current balance as "saved so far"

## What I would add next

- Optional AI coach that explains spending in plain language
- Per-category budgets and recurring entries
- Import from CSV
- Installable offline app (PWA)
