/* =====================================================================
   SLEIGH RUN — YOUR SETTINGS
   This is the only file you need to edit. Change the values between
   the quotes, save (or "Commit changes" on GitHub), and you're done.
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. YOUR BRANDING  (optional)
   --------------------------------------------------------------------- */
window.SLEIGH_BRAND = {

  // Your company or team name. Shown in the title, on the vans,
  // the market and the "Merry Christmas from ..." messages.
  // Leave it as "" for a plain Christmas game.
  name: "",

  // Your logo: upload the image to this folder and put its file name here,
  // e.g. "logo.png". A WHITE logo on a TRANSPARENT background looks best,
  // because it sits on dark blue and on the red vans.
  // Leave it as "" to show your name (or "Sleigh Run") as text instead.
  logo: "",

  // The game's name.
  title: "Sleigh Run",

  // Colours as hex codes (#RRGGBB). Find yours with any "colour picker" online.
  colors: {
    dark:   "#0d2b52",   // background, panels and text
    accent: "#c8102e",   // buttons, the vans and highlights
    gold:   "#f2c14e"    // stars, rewards and fairy lights
  }
};


/* ---------------------------------------------------------------------
   2. SHARED LEADERBOARD  (optional, see README step 3)
   Pick ONE option. Leave both links as "" and each player only sees
   their own scores.
   --------------------------------------------------------------------- */

// Option A, Microsoft 365 (SharePoint list + Power Automate):
//   paste the "Get scores" flow link into SLEIGH_SCORES_URL and the
//   "Save score" flow link into SLEIGH_SAVE_URL.
// Option B, Google Sheet: paste your Apps Script link (ends in /exec)
//   into SLEIGH_SCORES_URL and leave SLEIGH_SAVE_URL as "".
window.SLEIGH_SCORES_URL = "";
window.SLEIGH_SAVE_URL = "";


/* ---------------------------------------------------------------------
   3. ONLINE CHRISTMAS MARKET  (optional, see README step 4)
   A live lobby where players drive around, chat, have snowball fights
   and hunt for golden baubles. Paste your Firebase config between the
   { } braces. Leave it as null to switch the market off.
   --------------------------------------------------------------------- */

window.SLEIGH_FIREBASE = {
  apiKey: "AIzaSyCx_3ZOUqlfFn0NVtyNf7zQjc8ZeguW5f8",
  authDomain: "sleigh-run-dem.firebaseapp.com",
  databaseURL: "https://sleigh-run-dem-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "sleigh-run-dem",
  storageBucket: "sleigh-run-dem.firebasestorage.app",
  messagingSenderId: "585999700475",
  appId: "1:585999700475:web:87e209e974ab83d3073b5e"
};
window.SLEIGH_MARKET_CHAT = false;

// Chat in the market. Set to false for a PUBLIC demo (e.g. a link you post online):
// players can still drive, throw snowballs, send emotes and hunt baubles, but can't type messages.
window.SLEIGH_MARKET_CHAT = true;
