export type AppPrivacy = {
  name: string;
  tagline?: string;
  collects?: string[];
  thirdParties?: string[];
  hasAccountDeletion?: boolean;
  /** How long data is kept and what deletion removes, shown with the deletion instructions. */
  retention?: string[];
  /** Overrides the shared date when an app's policy was written later. */
  lastUpdated?: string;
};

// Registered apps. Unknown slugs fall back to a generic stub policy
// using a slug-derived name — useful for first submissions before
// the app collects anything meaningful.
export const APPS: Record<string, AppPrivacy> = {
  caliburr: {
    name: "Caliburr",
    tagline: "Coffee dial-in app",
    collects: [
      "Your account email (via Sign in with Apple or Sign in with Google)",
      "Recipes, equipment entries, and other content you create in the app",
      "Photos you upload to your recipes or equipment listings",
    ],
    thirdParties: [
      "Apple — Sign in with Apple, App Store subscription management",
      "Google — Sign in with Google",
      "Supabase — account, content, and image storage",
      "RevenueCat — subscription management for backer features",
    ],
    hasAccountDeletion: true,
  },
  "stash-note": {
    name: "Stash Note",
    tagline: "Cross-platform notes",
    collects: [
      "Your account email (via Sign in with Apple or Sign in with Google)",
      "Your notes and any media you embed in them",
    ],
    thirdParties: [
      "Apple — Sign in with Apple",
      "Google — Sign in with Google",
      "Supabase — account and note storage, sync",
    ],
    hasAccountDeletion: true,
  },
  podpocket: {
    name: "Podpocket",
    tagline: "Podcast player",
    lastUpdated: "December 30, 2026",
    collects: [
      "Without an account, the podcasts and episodes you listen to are never sent to me. Your podcasts, queue, listening history, bookmarks and downloads are stored on your device. They may be included in your own device backups, such as iCloud Backup, under Apple's terms.",
      "An account is optional and only used to keep your devices the same. If you sign in, I collect your email address and give your account an ID, so your devices can find each other.",
      "While you're signed in, these are stored with your account: the podcasts you follow and their feed addresses, your folders, your queue, which episodes you've played or removed, your place in each episode, your bookmarks and their labels, your playback settings, and a random ID for each device. They're used to keep your devices the same and nothing else.",
      "Some paid podcasts give you a private feed address that works like a password. If you follow one while signed in, that address is stored with your account too.",
      "Downloads, recent searches and notification choices aren't saved to your account.",
      "Podpocket counts how it's used, so I can see what's worth improving: when it's opened, which screens are visited, and when a podcast is added, subscriptions are imported, an episode is played, finished or downloaded, or a bookmark is saved. It also reports where in the app's code something went wrong. It never says which podcast or episode, or what you searched for or typed, and error messages that could mention any of that are removed before they're sent. Each report carries a random ID made on your device, the app's version, your device's model and screen size, and its system version. They aren't connected to your account or email address.",
      "To stop all of it, turn off Share anonymous usage and errors in Settings. That also erases the random ID from your device.",
      "To check for app updates, Podpocket sends a random ID for that installation. If an update fails to start, it also sends the error. Neither is linked to your account.",
    ],
    thirdParties: [
      "Clerk: signs you in and emails your code. It holds your email address and records of sign-ins, such as the IP address and type of device.",
      "Cloudflare: stores your account's data and passes changes between your devices.",
      "Expo: delivers app updates. It receives the random installation ID, your IP address and any update error.",
      "PostHog: stores the anonymous usage counts and error reports. Your IP address reaches it when one is sent, but it's set not to keep the address or work out your location from it.",
      "Apple: answers podcast searches and supplies the list of popular shows. It receives what you search for.",
      "The podcasts you follow: episodes, artwork, chapters and transcripts come straight from each podcast's own hosting company. As with any podcast app, it can see your IP address and which episodes you play or download.",
      "Clerk, Cloudflare, Expo and PostHog work on my behalf and must protect your data at least as well as this policy does. Podcast hosts and Apple act under their own policies.",
    ],
    hasAccountDeletion: true,
    retention: [
      "Data saved to your account is kept until you delete the account. That includes a record of podcasts you've since stopped following.",
      "Deleting your account erases it and its data right away. Cloudflare can keep recovery copies for up to 30 days after that.",
      "To stop using your account without deleting anything, sign out in Settings. Your podcasts stay on your device either way, until you choose Delete everything or remove the app.",
    ],
  },
  equipless: {
    name: "Equipless",
    tagline: "Habit-building workout tracker",
    collects: [
      "Your account email (if you choose to sign in)",
      "Workout history and routines you create",
    ],
    thirdParties: [
      "Apple — Sign in with Apple",
      "Google — Sign in with Google",
    ],
    hasAccountDeletion: true,
  },
  bonfire: {
    name: "Bonfire Party Games",
    tagline: "Local-multiplayer party games",
    collects: [
      "Nothing on a server. Bonfire is local-only — the nickname you choose, the role you're dealt, and any game state stay on your device or are broadcast only to other phones in the same room over Bluetooth and your local Wi-Fi network.",
      "An anonymous device id (identifierForVendor on iOS, ANDROID_ID on Android) used by the room's host phone to recognize you across reconnects within a game. The id never leaves the local Bluetooth/Wi-Fi session.",
      "Bluetooth and Local Network permissions are used solely for in-room peer-to-peer play. The app does not scan for nearby people outside an active game lobby, does not log Bluetooth or Wi-Fi data anywhere, and does not transmit any of it off your device.",
    ],
    thirdParties: [],
    hasAccountDeletion: false,
  },
  helm: {
    name: "Helm",
    tagline: "Ad-free Android TV remote",
    lastUpdated: "August 14, 2026",
    collects: [
      "Nothing on a server. Helm has no accounts, no backend, and no analytics. It talks to one thing: the TV sitting on your own Wi-Fi network.",
      "Details of the TVs you pair stay on your device — the TV's name, its address on your local network, the client certificate Helm generates for it, and a MAC address if you enter one yourself for Wake-on-LAN. The private key behind that certificate is held in the device's secure storage (iOS Keychain / Android Keystore) and never leaves the phone.",
      "Local Network permission is used only to find Android TV and Google TV devices advertising themselves on your Wi-Fi, and to open the encrypted connection that carries your button presses. Helm does not scan for anything else, does not read your network's traffic, and does not log or transmit anything about your network.",
      "Text you type in keyboard mode goes straight to the TV over that encrypted local connection. It is not stored, logged, or copied anywhere.",
      "Helm never learns what you watch. It sends key presses; it does not receive or record your viewing history.",
      "Removing a TV in Helm erases its certificate and key immediately. Deleting the app removes everything at once. There is no copy anywhere else to ask for.",
    ],
    thirdParties: [],
    hasAccountDeletion: false,
  },
  foreshore: {
    name: "Foreshore",
    tagline: "Eating-window tracker",
    lastUpdated: "August 14, 2026",
    collects: [
      "Nothing on a server. Foreshore has no accounts, no backend, and no analytics — the app makes no network requests to send your data anywhere, because there is nowhere for it to go.",
      "What you log — the time of your first and last bite each day, and the eating window you set — is written to a database file on your device and read back by the app. Nothing else touches it.",
      "Foreshore does not read from or write to Apple Health or Google Fit, and asks for no health permissions.",
      "Reminders are scheduled locally by the operating system from times you chose. There is no push token and no server, so nobody — me included — knows when or whether the app notified you.",
      "On iOS, the widget and Live Activity are handed two numbers: the minute your window opens and the minute it closes. Everything they display is worked out from those and the clock. Your daily log is not shared with them.",
      "If your phone backs itself up to iCloud or Google's backup service, the app's database may be included in that backup under Apple's or Google's own terms. That is a backup of your device that you control, not a transfer to me.",
      "Deleting the app deletes the database and everything recorded in it.",
    ],
    thirdParties: [],
    hasAccountDeletion: false,
  },
};

export function deriveAppFromSlug(slug: string): AppPrivacy {
  const name = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  return { name };
}

export function getApp(slug: string): AppPrivacy {
  return APPS[slug] ?? deriveAppFromSlug(slug);
}
