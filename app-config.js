/* BébéSync asset version. Must match window.BB_VERSION in index.html; a mismatch means a stale cache mixed old JS with new HTML, and the app heals itself with one reload. */
window.BB_ASSET_VERSION = 78;

/* BébéSync settings. Fill in the support email once, between the quotes. Leave empty to hide the support line. */
window.BB_SUPPORT_EMAIL = 'batiashelly@gmail.com';

/* Notification relay (free Cloudflare Worker). Public values only. */
window.BB_PUSH = { url: 'https://bebesync-push.bebesync.workers.dev/', key: 'BEsJ5IiNSC6_h-JeKZJMIcI2GCv2vrXmDxAcj2cvJobxaFFEzpeKq5wY1XQzg-YnUOc9r6DcBl2CbF2bQfvCdPk' };

/* Trial and lock (v37). OFF since Dec 15 2026: Batia switched the launch to fully free (no trial gate, no payment).
   The whole trial/lock path stays in the code, dormant. Set true to switch the client lock back on.
   Two-key switch: the Firestore rule lockOn() must also be true. Exempt families (ABWRTHKA3G, CMSSJYQT69) are never locked. */
window.BB_LOCK_ENABLED = false;
window.BB_ASK_EXISTING = false; /* true = ask families that joined before v21 to register, even while the lock is off */
window.BB_TRIAL_DAYS = 5;
/* Grace (v75): nobody is locked before this moment, whatever their trial start. Epoch ms. 1797544800000 = Fri Dec 18 2026 00:00 IST, so the app stays open through Thu Dec 17. Set 0 for no grace. The Firestore rule graceUntilMs() must carry the same number. Dormant while the lock is off. */
window.BB_LOCK_GRACE_UNTIL = 1797544800000;
/* Premium display (v78): false hides the Premium banner and the subscription-terms link in settings.
   price.js / premium-ui.js / the terms sheet stay in the code; set true to show them again when payments return. */
window.BB_PREMIUM_VISIBLE = false;
