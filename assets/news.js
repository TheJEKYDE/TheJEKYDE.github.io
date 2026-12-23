// Edit this file to add news and work-in-progress items. No other code changes needed.
// game: "battle-dice" | "ecosystem-lab" | "pakjesfeest" | "kampen" | "space-program" | "all" (shows on every page)   kind: "milestone" | "update" | "news"
// status (WIP): "building" | "testing" | "planned"
// Optional nl: { title, text } is used on the Dutch game pages.

window.NEWS = [
  { game: "space-program", date: "2026-12-23", kind: "update", title: "Fewer pauses, sharper choices", text: "Finished work no longer stops the clock, and proven rockets can go straight to the result. Waiting for better weather and asking Congress for more money now have a price. Launches, the Moon and splashdown have new light and effects.",
    nl: { title: "Minder pauzes, scherpere keuzes", text: "Afgerond werk zet de klok niet meer stil en met een bewezen raket ga je direct naar de uitslag. Wachten op beter weer en meer geld vragen aan het Congres hebben nu een prijs. Lanceringen, de maan en de landing in zee hebben nieuw licht en nieuwe effecten." } },
  { game: "space-program", date: "2026-12-14", kind: "milestone", title: "Space Program Manager announced", text: "A space race management game, from the V-2 to the Moon landing, is in development.",
    nl: { title: "Space Program Manager aangekondigd", text: "Een managementspel over de ruimterace, van de V-2 tot de maanlanding, is in ontwikkeling." } },
  { game: "kampen", date: "2026-12-02", kind: "milestone", title: "Kampen c. 1650 is online", text: "Fly through a 3D reconstruction of Kampen on the IJssel in your browser.",
    nl: { title: "Kampen c. 1650 staat online", text: "Vlieg in je browser door een 3D-reconstructie van Kampen aan de IJssel." } },
  { game: "ecosystem-lab", date: "2026-11-26", kind: "milestone", title: "Ecosystem Lab is playable", text: "Play the pixel-art ecosystem simulator in your browser.",
    nl: { title: "Ecosystem Lab is speelbaar", text: "Speel de pixel-art ecosysteemsimulator in je browser." } },
  { game: "all", date: "2026-11-12", kind: "milestone", title: "Live on Google Play", text: "Pakjesfeest and Battle Dice Simulator are available to download.",
    nl: { title: "Live op Google Play", text: "Pakjesfeest en Battle Dice Simulator zijn te downloaden." } }
];

window.WIP = [
  { game: "space-program", title: "Sound", status: "building", note: "Radio calls, alarms, engine rumble and music.",
    nl: { title: "Geluid", note: "Radioberichten, alarmtonen, motorgerommel en muziek." } },
  { game: "space-program", title: "Android release", status: "planned", note: "Free on Android.",
    nl: { title: "Android-release", note: "Gratis op Android." } }
];

window.GAMES = {
  "space-program": { name: "Space Program Manager", url: "games/space-program-manager/" },
  "battle-dice": { name: "Battle Dice Simulator", url: "games/battle-dice-simulator/" },
  "pakjesfeest": { name: "Pakjesfeest", url: "games/pakjesfeest/" },
  "ecosystem-lab": { name: "Ecosystem Lab", url: "games/ecosystem-lab/" },
  "kampen": { name: "Kampen c. 1650", url: "games/kampen/" }
};
