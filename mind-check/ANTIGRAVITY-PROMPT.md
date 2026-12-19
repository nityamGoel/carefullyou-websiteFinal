# Prompt to paste into Antigravity

Copy everything below the line into the Antigravity agent chat, with your website project open.

---

I've added a folder called `mind-check` to this project. It is a finished, self-contained quiz page (HTML, CSS and JavaScript in `mind-check/index.html`, settings in `mind-check/config.js`).

Please:
1. Make sure the `mind-check` folder sits at the root of the site that gets deployed, so the quiz opens at `/mind-check/` (for example https://carefullyou.com/mind-check/). If this project builds into a `public`, `static` or `dist` folder, put `mind-check` where static files are served from.
2. Add a link or button called "Shooter Mind Check" in the site navigation (and, if there is a workshops or shooters section, a button there too) that goes to `/mind-check/`. Match the existing button style.
3. Do not change `mind-check/index.html`, `mind-check/google-sheet-script.gs` or the quiz logic. Only `mind-check/config.js` holds settings.
4. Run the site locally and confirm `/mind-check/` loads, the details form shows, and the quiz can be completed.
5. Commit the changes with the message "Add Shooter Mind Check quiz" and push to GitHub.
