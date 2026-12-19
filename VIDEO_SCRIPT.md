# MoneyWise video script (target 2:30, hard limit 3:00)

Video is worth 13 marks. The marking guide wants: the problem, who it helps, all six features demonstrated, how you built it plus one problem you solved, and what you would add next. Speak in your own words and change anything that does not sound like you. English or Hindi is fine; showing your face is optional.

## Before you record

1. Open the **live link** in a fresh incognito window (proves no login is needed).
2. Press **Load sample data** once, then **Delete all data**, so you can show a clean start. You will load the sample again during the demo.
3. Have two views ready: laptop window, and the same page in browser DevTools phone mode (about 390px wide) or your real phone.
4. Close other tabs, turn on Do Not Disturb, zoom the browser to 110% so text is readable.
5. Record at 1080p. Keep one take per section so mistakes are easy to redo.

## Script

**0:00 - 0:20 Introduce yourself and the problem** (show the empty app)

"Hi, I'm `NAME` from `CLASS / SCHOOL`. My app is MoneyWise. Pocket money disappears fast and it is hard to save for something like headphones when you don't know where it went. MoneyWise fixes that."

**0:20 - 0:50 Who it helps** (show the dashboard with sample data)

"It is for students who get pocket money. Take Kabir, who wants to save ₹2,000 by a date. MoneyWise shows his balance, where his money goes, and how much to save every day. No login is needed and data stays in the browser."

**0:50 - 2:00 Demonstrate all six features** (about 11 seconds each)

1. **F1 Add and validate:** Press *Add entry* with the form blank to show the errors. Type `-5`, show the error. Then add a real expense: Money out, Food and snacks, ₹40, note "Samosa". Say: "It rejects blank fields, negative amounts and future or impossible dates."
2. **F2 Saved history:** Point at the newest-first list. **Refresh the page** and show the records are still there. Say: "Saved in the browser, so it survives refresh."
3. **F3 Edit and delete:** Click *Edit* on one entry, change the amount, save. Point at the totals, donut chart and alerts changing. Delete one entry and tap *Undo*.
4. **F4 Filter:** Choose a category, then press *Last 7 days*, then type a word in search.
5. **F5 Goal and dashboard:** Show totals, balance, the donut chart, the 7-day bar chart and the goal progress bar. Open *Set or change goal* and change the target date to show the bar and alerts update.
6. **F6 Smart alerts:** Read two aloud: "Save ₹55 a day to reach your goal in 20 days" (calculated from what is still needed and the days left) and "Food and snacks are 45% of your spending." Mention the inactivity alert.

Quickly switch to the **phone view** for 5 seconds: "It works on a small phone screen too." Optionally flash dark mode.

**2:00 - 2:40 How you built it and one problem you solved**

"I built it with plain HTML, CSS and JavaScript, no libraries, and used Claude as an AI tool to help write and test the code. I kept the calculations in a separate file so I could test them. One problem I solved was dates: working out days left to a goal can go wrong around daylight saving and month ends, so I compare plain year-month-day values instead of clock times. I also test impossible dates like 31 February."

(Swap in your own real problem if you had a different one. Judges like a genuine story.)

**2:40 - 2:55 What you would add next**

"Next I would add category budgets, recurring entries, CSV import and an AI coach that explains spending in plain language. Thank you for watching."

## Timing tips

- Rehearse once with a timer. If you run long, shorten the intro and the "built it" part, never the six-feature demo.
- Say what you are clicking while you click it.
- Upload as **Unlisted** on YouTube, or share on Google Drive with "Anyone with the link can view". Open the link in incognito to confirm.

## Submission checklist

- [ ] Public GitHub repo with all files and screenshots
- [ ] README links filled in (live app, video), tools list completed honestly
- [ ] Live link opens in incognito, no login, works on a phone, stays live until 27 December 2026
- [ ] Video 2-3 minutes, link works for anyone
- [ ] No passwords, API keys or real personal details anywhere
- [ ] Same tool list in the README and the submission form
