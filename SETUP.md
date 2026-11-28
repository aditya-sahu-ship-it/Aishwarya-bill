# Aishwarya Bill – setup guide

The app is a set of plain files (an installable web app). It needs two free things:
1. **Hosting** – a web address the phone and computer open.
2. **Sync (optional)** – a free Firebase project so bills made on the phone show up on the computer.

Without sync, everything still works on each device separately.

---

## 1. Put the app online (pick one)

### Option A: Netlify Drop (5 minutes, no coding)
1. Unzip `aishwarya-bill-app.zip` on the computer. You get a folder named `billapp`.
2. Open https://app.netlify.com/drop and sign up free (Google sign-in is fine).
3. Drag the whole `billapp` folder onto the page.
4. Netlify gives a link like `https://something.netlify.app`. In *Site configuration → Change site name* you can rename it, e.g. `aishwarya-bill.netlify.app`.
5. For later updates: open the site in Netlify → *Deploys* → drag the new folder again.

### Option B: GitHub Pages (Claude can push updates for you)
1. Create a free GitHub account, then a new **public** repository named `aishwarya-bill` (empty).
2. Connect GitHub to Claude: https://claude.ai/connect-github and tell Claude the repository name.
3. Claude uploads the files. Then in the repo: *Settings → Pages → Branch: main, folder: / (root) → Save*.
4. The link is `https://<your-username>.github.io/aishwarya-bill/`.

## 2. Turn on phone ↔ computer sync (Firebase, free)
1. Open https://console.firebase.google.com → **Add project** → name `aishwarya-bill` → you can turn off Google Analytics → Create.
2. Left menu **Build → Authentication → Get started → Email/Password → Enable → Save**.
3. Left menu **Build → Firestore Database → Create database** → pick location **asia-south1 (Mumbai)** → *Start in production mode* → Create.
4. In Firestore, open the **Rules** tab, replace everything with this and press **Publish**:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /shops/{uid}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
5. Click the ⚙️ gear (Project settings) → under *Your apps* click the **</>** (Web) icon → nickname `bill` → Register app. Firebase shows a `firebaseConfig = { ... }` block. Copy that block.
6. In the bill app: **Settings → Sync → paste the code → Save**. (Or send it to Claude to build it in, so Dad doesn't have to paste it.)
7. Type a shop email and a password (choose one; the first time it creates the account) → **Sign in & sync**.
8. On the second device, open the app → Settings → paste the same code → sign in with the **same email and password**.

The top bar shows ☁️ when synced, 📴 when offline. Bills made offline sync on their own when internet returns.

## 3. Install the app
**Android phone (Chrome):** open the link → menu ⋮ → **Add to Home screen / Install app** → Install. An "Aishwarya Bill" icon appears.
**Shop computer (Chrome or Edge):** open the link → click the install icon (⊕ / monitor with arrow) at the right end of the address bar → Install. Or use Settings → *Install app* inside the app.

## 4. Printing
Press **Save & Print** or **Print / PDF**. In the print window choose your printer (put yellow paper in) or **Save as PDF**. Paper: **A4**. Two copies (Original and Duplicate) come on one sheet. In Settings you can choose side by side (A4 sideways, default) or top and bottom.

## 5. Adding your real products
Products tab → **Blank template** (downloads an Excel file) → fill columns *Name, Hindi Name, Rate, Unit, Key (Y/N)* → **Import Excel/CSV**. Same name = updated, not duplicated. Then press **Remove samples**. Customers can be imported the same way.

## 6. Backup
Settings → **Download full backup** every month or two and keep the file in Google Drive. **Restore from backup** brings it back.
