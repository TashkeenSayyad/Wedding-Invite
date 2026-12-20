// Renders the Baarat & Rukhsati video invitation: out/baarat-rukhsati-invite.mp4, 1080×1920, 30fps,
// set to the same Alfaaz instrumental the site plays, and its cover, out/baarat-rukhsati-invite.jpg.
//
//   node scripts/make-video.mjs                    # the groom's side's video and cover
//   node scripts/make-video.mjs --bridal           # the bride's family's: …-bridal.mp4 / .jpg
//   node scripts/make-video.mjs --still 12 [--bridal]  # one frame, out/video-frame.png
//   node scripts/make-video.mjs --images [--bridal]    # the two still images for sending as pictures:
//        out/baarat-rukhsati-card[-bridal].jpg (the whole invitation on the card) and
//        out/baarat-rukhsati-evening[-bridal].jpg (the lanterns, the venue and the QR), 2160×3840
//
// The scene is scripts/video/scene.html. It has no animation of its own: render(t) sets the frame
// for time t, so this steps t, screenshots, and hands the frames to ffmpeg. The output is the same
// on every run. Needs ffmpeg and Playwright's Chromium (both preinstalled in the cloud sessions).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import os from "node:os";
import QRCode from "qrcode";
import { SITE } from "../src/config.js";

// Playwright is not a dependency of the site; the cloud sessions have it installed globally.
const { chromium } = createRequire(import.meta.url)("playwright");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const scene = pathToFileURL(path.join(root, "scripts/video/scene.html")).href;
const out = path.join(root, "out");
const frames = path.join(out, "video-frames");
const FPS = 30;
// The track is quiet for its first half minute and opens out at ~0:36, so the video starts it at
// 0:30: the envelope opens on the soft part, the letter opens on the swell (6.2s in), the date is
// revealed on the downbeat after the breath (18.15s), and the video ends as the track falls quiet.
const MUSIC = path.join(root, "public/assets/music.mp3");
const MUSIC_FROM = 30;

const args = process.argv.slice(2);
const BRIDAL = args.includes("--bridal");
const NAME = "baarat-rukhsati-invite" + (BRIDAL ? "-bridal" : "");
// the QR on the last page opens this side's own page: wine on pale gold, the polarity every
// phone camera reads (as on the printed QR from npm run links)
const qr = await QRCode.toString(SITE + (BRIDAL ? "bridal/" : ""), {
  type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#4a0d1a", light: "#f7e3b5" },
});

const launch = () => chromium.launch();
async function page(browser, scale = 1) {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  await p.goto(scene + (BRIDAL ? "?side=bridal" : ""));
  await p.evaluate(() => window.ready);
  await p.evaluate((svg) => window.setQR(svg), qr);
  return p;
}

mkdirSync(out, { recursive: true });

if (args.includes("--still")) {
  const browser = await launch();
  const p = await page(browser);
  await p.evaluate((t) => window.render(t), +args[args.indexOf("--still") + 1] || 0);
  const file = path.join(out, "video-frame.png");
  await p.screenshot({ path: file });
  await browser.close();
  console.log(file);
  process.exit(0);
}

if (args.includes("--images")) {
  // at twice the stage's size, so the type stays sharp when a phone zooms in on it
  const browser = await launch();
  const p = await page(browser, 2);
  for (const kind of ["card", "evening"]) {
    await p.evaluate((k) => window.still(k), kind);
    const file = path.join(out, `baarat-rukhsati-${kind}${BRIDAL ? "-bridal" : ""}.jpg`);
    await p.screenshot({ path: file, type: "jpeg", quality: 90 });
    console.log(file);
  }
  await browser.close();
  process.exit(0);
}

rmSync(frames, { recursive: true, force: true });
mkdirSync(frames, { recursive: true });

const probe = await launch();
const DURATION = await (await page(probe)).evaluate(() => window.DURATION);
await probe.close();
const total = Math.round(DURATION * FPS);
const workers = Math.max(1, Math.min(4, os.cpus().length - 1));
let done = 0;

await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const browser = await launch();
  const p = await page(browser);
  for (let i = w; i < total; i += workers) {
    await p.evaluate((t) => window.render(t), i / FPS);
    await p.screenshot({ path: path.join(frames, `f${String(i).padStart(5, "0")}.png`) });
    if (++done % 60 === 0) process.stdout.write(`${done}/${total} frames\n`);
  }
  await browser.close();
}));

// the cover is the first frame — the names over the envelope, before anything moves, which is also
// what a chat shows for the video before it is played. It carries no date: the date is the reveal.
execFileSync("ffmpeg", ["-y", "-v", "error", "-i", path.join(frames, "f00000.png"), "-q:v", "2",
  path.join(out, NAME + ".jpg")], { stdio: "inherit" });

const file = path.join(out, NAME + ".mp4");
const audio = existsSync(MUSIC)
  ? ["-ss", String(MUSIC_FROM), "-t", String(DURATION), "-i", MUSIC]
  : [];
execFileSync("ffmpeg", [
  "-y", "-v", "error",
  "-framerate", String(FPS), "-i", path.join(frames, "f%05d.png"),
  ...audio,
  ...(audio.length ? [
    // a social video is played at the phone's own volume, so it is levelled to a normal loudness
    // here, not the quieter level the site's autoplaying copy is kept at
    "-af", `loudnorm=I=-18:TP=-1.5:LRA=11,afade=t=in:d=1.2,afade=t=out:st=${DURATION - 2.6}:d=2.6`,
    "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-shortest",
  ] : []),
  // the film grain is what costs bits: crf 23 with the grain tune keeps it and the foil intact
  // and brings a side in at ~15 MB, under the 16 MB a chat app will forward without re-cutting
  "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-tune", "grain", "-pix_fmt", "yuv420p",
  "-profile:v", "high", "-level", "4.1", "-movflags", "+faststart",
  file,
], { stdio: "inherit" });
rmSync(frames, { recursive: true, force: true });
console.log(file);
