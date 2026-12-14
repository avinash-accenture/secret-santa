# Secret Santa draw

A Secret Santa name draw for family and friends. Nobody needs to log in or sign up.

**Live page:** https://avinash-accenture.github.io/secret-santa/

- **Family rule:** nobody draws someone from their own family (spouses, parents, children, siblings).
- **Adults and kids:** adults draw adults and kids draw kids. You can switch this off.
- **No swaps:** two people never draw each other. You can switch this off too.
- **Private links:** each person gets a link to send on WhatsApp. Opening it shows only that person's match, in a gift they tap to unwrap.
- **Hidden from the organizer:** you can't see the matches either, so you can play too.

The whole app is one file, `index.html`. There's no server or database, and nothing to install.

---

## One-time setup: turn on GitHub Pages

You only do this once. After that, the page updates itself whenever you push to `main`.

1. Open the repo on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**. Don't choose "Deploy from a branch".
3. Go to the **Actions** tab, open **Test and deploy to GitHub Pages**, and click **Run workflow** to start the first deploy.
4. When it shows a green tick (about a minute), the page is live at
   **https://avinash-accenture.github.io/secret-santa/**

The repo must stay **public** for free GitHub Pages.

---

## Every year: running the draw

1. **Open the live page** on the device you'll use for the whole draw, such as your phone or laptop.
2. **Start fresh.** If last year's draw is still showing, tap **Start over with a new draw** twice. Your families from last year are still there to edit.
3. **Set up the event.**
   - Fill in the event name, budget and exchange day. The event name fills in the new year by itself.
   - Leave **This page's public link** blank. The page uses its own GitHub Pages address.
4. **Update the families.** Use one card per household, and tag each person **Adult** or **Kid**. Kids grow up, so check the tags each year. Someone coming alone gets a card of their own.
5. **Draw.** Tap **Draw names**. If a fair draw isn't possible, the page says why, for example when there's only one kid.
6. **Test your own link.** Send it to yourself, open it on your phone, and unwrap it.
7. **Send the rest.** Tap **WhatsApp** next to each person, and tick **Sent** as you go. Kids' links can go to a parent.

**Do the whole draw on one device.** The setup and the draw are saved only in that browser. If you clear its data, or switch devices partway through, you'll need to draw again and resend the links.

**Have the matches handy, just in case.** You can tap **Show all matches** (it asks you to tap twice) if someone loses their link. You can also just resend their WhatsApp link.

---

## Changing the page

1. Edit `index.html`.
2. Check it locally (see below).
3. Commit and push to `main`.

The **Test and deploy** workflow runs the tests. If they pass, it publishes the new version, usually within a minute or two. If the tests fail, nothing is published and the live page stays as it was.

**Don't change `KEY` in the script during the season.** Links that were already sent were scrambled with it, and they'd stop working.

### Running it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```sh
git clone https://github.com/avinash-accenture/secret-santa.git
cd secret-santa
npm start      # serves the page, usually at http://localhost:3000
npm test       # checks the draw rules and the links
```

No Node? Run `python3 -m http.server 8000` and open http://localhost:8000. Or just double-click `index.html`.

Links made on your computer only work on your computer. Use the live page for the real draw.

---

## How it works

**Links:** each person's link ends in `#ss-…`. That code holds their name, their match, the budget, the date and the event name. The text is scrambled and has a check digit, so a link that gets cut off shows an "incomplete link" message instead of a wrong name. The scrambling stops anyone reading their match by glancing at the link, but it isn't real encryption. That's fine for family and friends.

**The draw:** people are split into pools (adults and kids), and each pool is drawn separately. The draw uses a randomized backtracking search, so every valid draw is possible. Within a pool, nobody gets themselves, anyone in their own family, or (if "no swaps" is on) someone who drew them.

Before drawing, the page checks that a fair draw is possible. A family that makes up more than half of a pool can't be matched, and the page tells you why. If a no-swap draw turns out to be impossible, it draws again without that rule and says so.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `tests/draw.test.mjs` | Tests for the draw rules and links, run with `npm test` |
| `.github/workflows/pages.yml` | Runs the tests, then publishes to GitHub Pages on every push to `main` |
| `package.json` | `npm start` and `npm test` shortcuts |
