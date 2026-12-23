# Step 14 prop: Namoona Daftar

A one-interaction prop for the core interaction in step 14. It looks like a WhatsApp chat, but it is **not** connected to WhatsApp, has no sign-in, no database and no deploy. It uses **synthetic data only**.

## What it does

1. The owner taps **“Bill ki tasveer bhejein”** to "send" one synthetic distributor bill photo.
2. The bot replies with the list read from the bill: medicine, batch, expiry and quantity.
3. The owner confirms the list or taps **“Badlein”** on a line, fixes it and saves it.
4. The bot shows the updated ledger, with every item inside 90 days of expiry in a highlighted **“90 din ke andar khatam hone wali dawaiyan”** section.

The fixed “today” is **22-12-2026** (in `flow.js`), so the 90-day test is the same whenever the prop is opened. The **“Naya bill shuru karein”** button resets it for the next person.

## The deliberate wrong line

The bill photo (`bill-photo.svg`) shows **Bronchive Syrup**, batch **BR-044**, expiry **02-2027**, quantity 12. The bot’s read list says expiry **09-2027**. This is the one deliberate error, to see whether the owner really checks.

If the owner fixes it to `02-2027` and confirms, Bronchive Syrup appears in the flagged section (68 days left on 22-12-2026). If they confirm without fixing it, it stays under “Baaki stock” and is not flagged. Do not tell the participant which line is wrong.

There is also a small prior ledger in `flow.js` with two synthetic items: Kalmex 650mg (expiry 01-2027, flagged) and Cofrex Syrup (expiry 10-2027, not flagged).

## Files

| File | Job |
| --- | --- |
| `index.html` | The page shell: phone frame, header, chat area, composer, image lightbox |
| `styles.css` | The WhatsApp-style page design and responsive phone layout |
| `flow.js` | Chat flow logic only: synthetic data, state stages, validation, expiry days, 90-day flag, ledger building. No DOM, no CSS |
| `app.js` | The browser adapter: draws messages, buttons and forms, and calls `flow.js` |
| `bill-photo.svg` | The synthetic bill photo shown in the chat and in the lightbox |
| `README.md` | This file |

## How to open it on your phone

### Easiest: copy the folder (no command, works offline)

1. Copy the whole `venture/prototype/` folder to the phone, keeping all six files together: `index.html`, `styles.css`, `flow.js`, `app.js`, `bill-photo.svg`, `README.md`. Sending a zip of the folder by WhatsApp or email to yourself, then unzipping it on the phone, is fine.
2. On Android, open the phone’s Files app, go into the folder and tap `index.html`, then choose Chrome if asked.
3. On iPhone, open the Files app, go into the folder and tap `index.html`. If the Files preview does not run it, use the local server option below.

The prop makes no network calls after the files load, so it works without mobile data.

### If the phone will not run a local file: same Wi-Fi server

From the `venture/prototype/` folder on the computer, start a simple static server. This needs a command, so ask before running it:

```text
python -m http.server 8080
```

Find the computer’s local Wi-Fi IP address (for example `192.168.1.20`) and open this on the phone, on the same Wi-Fi:

```text
http://192.168.1.20:8080/
```

If the page does not load, check that the phone and computer are on the same Wi-Fi and that the computer’s firewall allows the connection. Only use this on your own trusted network; this is a test prop, not a public site.

On the computer itself, you can also double-click `index.html`.

## How the flow logic stays separate from the page

`flow.js` has no DOM and no design code. It exposes pure functions through `window.PrototypeFlow` (and `module.exports` for Node):

- `createState()` gives `{ stage: 'start', lines: [...], ledger: [] }`.
- `sendBill(state)` moves to `'awaiting-confirm'`.
- `editLine(state, lineId, patch)` returns a new state with that line changed.
- `validateLine(line)` returns a Roman Urdu error or `null`.
- `confirmBill(state)` moves to `'done'` and builds the ledger with `daysLeft` and `flagged`.
- `ledgerGroups(ledger)` returns `{ flagged, normal }`, sorted by days left.
- `reset()` returns a fresh state.

A future adapter can reuse the same steps without the page:

- **WhatsApp Business Cloud API:** an incoming image message calls `sendBill`; an interactive button reply calls `editLine` or `confirmBill`; the adapter renders the returned state as WhatsApp messages.
- **Web upload page:** the upload handler calls `sendBill`; the review form calls `editLine`; the confirm button calls `confirmBill`; the page renders the returned ledger.

The current browser adapter is `app.js`; it only renders messages and forwards taps/forms to `flow.js`.

## What this prop must not be used as

- Not a real WhatsApp integration, not a real photo parser, and not proof that real distributor bills will be read correctly.
- No sign-in, database, persistent storage, sync, deployment or real customer/register/bill data.
- Stockout warnings and monthly profit close are parked and are not part of this prop.
- Not evidence that owners will pay, save money, or keep using it after the session.
