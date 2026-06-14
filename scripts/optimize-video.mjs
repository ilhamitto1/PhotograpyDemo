import { spawn } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, "../public/assets");
const source = join(assetsDir, "video1.mp4");
const mp4Out = join(assetsDir, "video.mp4");
const webmOut = join(assetsDir, "video.webm");
const posterOut = join(assetsDir, "video-poster.jpg");

function isUpToDate() {
  if (!existsSync(source) || !existsSync(mp4Out) || !existsSync(webmOut)) {
    return false;
  }
  const srcTime = statSync(source).mtimeMs;
  return (
    statSync(mp4Out).mtimeMs >= srcTime &&
    statSync(webmOut).mtimeMs >= srcTime &&
    existsSync(posterOut) &&
    statSync(posterOut).mtimeMs >= srcTime
  );
}

function run(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn(ffmpegPath, args, { stdio: "inherit" });
    proc.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`)),
    );
  });
}

if (!existsSync(source)) {
  console.error("Source video not found:", source);
  process.exit(1);
}

if (isUpToDate()) {
  console.log("Video assets already optimized — skipping.");
  process.exit(0);
}

console.log("Optimizing video for mobile web…");

await run([
  "-y",
  "-i",
  source,
  "-c:v",
  "libx264",
  "-preset",
  "slow",
  "-crf",
  "26",
  "-profile:v",
  "main",
  "-level",
  "4.0",
  "-pix_fmt",
  "yuv420p",
  "-vf",
  "scale='min(1280,iw)':-2",
  "-movflags",
  "+faststart",
  "-an",
  "-metadata",
  "title=Burhan Rahimli Cinematic",
  mp4Out,
]);

console.log("Generating WebM…");

await run([
  "-y",
  "-i",
  source,
  "-c:v",
  "libvpx-vp9",
  "-crf",
  "32",
  "-b:v",
  "0",
  "-vf",
  "scale='min(1280,iw)':-2",
  "-an",
  "-row-mt",
  "1",
  webmOut,
]);

console.log("Extracting poster frame…");

await run([
  "-y",
  "-i",
  source,
  "-ss",
  "00:00:01",
  "-vframes",
  "1",
  "-q:v",
  "2",
  "-vf",
  "scale='min(1280,iw)':-2",
  "-update",
  "1",
  posterOut,
]);

console.log("Done:", { mp4Out, webmOut, posterOut });
