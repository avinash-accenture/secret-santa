# Secret Santa draw

A Secret Santa name draw that needs no logins and no server. It's a single HTML file.

- **Family rule:** nobody draws someone from their own family (spouses, parents, children, siblings).
- **Adults and kids:** adults draw adults and kids draw kids. You can switch this off.
- **No swaps:** two people never draw each other. You can switch this off too.
- **Private links:** each person gets a link to send on WhatsApp. Opening it shows only that person's match, in a gift they tap to unwrap.
- **Hidden from the organizer:** you can't see the matches either, so you can play too.

## How to run it

There's nothing to install or build. The whole app is `index.html`. Pick whichever option suits you.

### Option 1: Open the file (quickest, for trying it out)

1. Download or clone this repo:
   ```sh
   git clone https://github.com/<your-user>/secret-santa.git
   ```
2. Double-click `index.html` to open it in Chrome, Safari, Edge or Firefox.

This is good for setting up names and checking things look right. The private links it makes point to a file on your computer, so **they won't work on anyone else's phone**. Use Option 3 for the real draw.

### Option 2: Run a local web server

You need [Node.js](https://nodejs.org) 18 or newer.

```sh
cd secret-santa
npm start
```

Then open the address it prints, usually `http://localhost:3000`. As with Option 1, links only work on your own computer.

If you'd rather not use Node, Python works too:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

### Option 3: Put it online with GitHub Pages (use this for the real draw)

1. On GitHub, open this repo and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait a minute or two. The page will be at:
   `https://<your-user>.github.io/secret-santa/`
5. Open that address and run the draw there. Every link it makes will work on anyone's phone, with no login.

Pages is free for public repos. If your repo is private, Pages needs a paid GitHub plan. You can make the repo public, or use another free static host such as Netlify or Cloudflare Pages: drag the folder in and it's live.

### Running the tests

```sh
npm test
```

The tests check the draw rules and the links. They need Node 18 or newer and nothing else.

## Using it each year

1. **Open your hosted page** (see Option 3 above).
2. **Fill in the event:** name, budget and exchange day.
3. **Add everyone:** one card per family or household, with each person tagged **Adult** or **Kid**. Someone coming alone gets a card of their own.
4. **Draw:** tap **Draw names**.
5. **Send the links:** tap **WhatsApp** next to each person to send them their own link. Kids' links can go to a parent.
6. **Test first:** open your own link before you send the others.

Your setup and the draw are saved only in the browser you used. Do the whole draw on one device. To start fresh next year, tap **Start over** twice and edit the names. Your families from last year are still there.

## Hosting somewhere else

The page builds everyone's links from its own address. If you host it somewhere the page can't see its public address (a Claude artifact, for example), do one of these:
- Paste the public link into **This page's public link** in step 1.
- Set `DEFAULT_URL` near the top of the script in `index.html`.

## How the links work

Each link ends in `#ss-…`. That code holds the giver's name, their match, the budget, the date and the event name. The text is scrambled and checked, so a link that gets cut off shows an "incomplete link" message instead of a wrong name.

The scrambling is light. It stops someone from reading their match by glancing at the link, but it's not real encryption. That's fine for friends and family.

The page never sends anything anywhere. Everything happens in the browser.

## The draw rules

People are split into pools: adults and kids, unless you switch that off. Each pool is drawn separately with a randomized backtracking search, so every valid draw is possible. Within a pool, nobody gets themselves, anyone in their own family, or (if "no swaps" is on) someone who drew them.

Before drawing, the page checks that a fair draw is possible. A family that makes up more than half of a pool can't be matched, and the page tells you why. If a no-swap draw turns out to be impossible, it draws again without that rule and says so.
