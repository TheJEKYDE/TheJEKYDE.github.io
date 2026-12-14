// Edit this file to add news and work-in-progress items. No other code changes needed.
// game: "battle-dice" | "ecosystem-lab" | "pakjesfeest" | "kampen" | "all" (shows on every page)   kind: "milestone" | "update" | "news"
// status (WIP): "building" | "testing" | "planned"
// Optional nl: { title, text } is used on the Dutch game pages.

window.NEWS = [
  { game: "kampen", date: "2026-12-02", kind: "milestone", title: "Kampen c. 1650 is online", text: "Fly through a 3D reconstruction of Kampen on the IJssel in your browser.",
    nl: { title: "Kampen c. 1650 staat online", text: "Vlieg in je browser door een 3D-reconstructie van Kampen aan de IJssel." } },
  { game: "ecosystem-lab", date: "2026-11-26", kind: "milestone", title: "Ecosystem Lab is playable", text: "Play the pixel-art ecosystem simulator in your browser.",
    nl: { title: "Ecosystem Lab is speelbaar", text: "Speel de pixel-art ecosysteemsimulator in je browser." } },
  { game: "all", date: "2026-11-12", kind: "milestone", title: "Live on Google Play", text: "Pakjesfeest and Battle Dice Simulator are available to download.",
    nl: { title: "Live op Google Play", text: "Pakjesfeest en Battle Dice Simulator zijn te downloaden." } }
];

window.WIP = [];

window.GAMES = {
  "battle-dice": { name: "Battle Dice Simulator", url: "games/battle-dice-simulator/" },
  "pakjesfeest": { name: "Pakjesfeest", url: "games/pakjesfeest/" },
  "ecosystem-lab": { name: "Ecosystem Lab", url: "games/ecosystem-lab/" },
  "kampen": { name: "Kampen c. 1650", url: "games/kampen/" }
};
