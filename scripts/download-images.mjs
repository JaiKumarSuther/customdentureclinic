/**
 * Downloads every image the site needs into /public/images with clean local
 * filenames. The app points at /images/... so once this finishes the whole
 * site serves images locally (fast, no hotlinking).
 *
 * Run ONCE on any machine with internet access:
 *   node scripts/download-images.mjs
 *
 * Safe to re-run: it SKIPS files already downloaded and only retries the
 * missing ones. Each download retries up to 4 times with backoff, so transient
 * "fetch failed" network blips no longer cause a permanent failure.
 */
import { writeFile, mkdir, access } from "node:fs/promises";
import { join } from "node:path";

const CDN = "https://www.customdentureclinic.com/wp-content/uploads";

// localName  ->  source URL on the clinic CDN
const MAP = {
  // Hero slideshow (these share sources with the gallery, which are known-good)
  "hero-brothers.jpg": `${CDN}/2020/09/dental-prosthetist-sunshine-coast.jpg`,
  "hero-lab.jpg": `${CDN}/2024/08/ROS07055.webp`,
  "hero-care.jpg": `${CDN}/2024/08/DSC02782.webp`,
  "hero-result.jpg": `${CDN}/2025/11/why-choose-us-gallery-1.webp`,

  // Team
  "team-andre.jpg": `${CDN}/2020/07/andre.jpg`,
  "team-pierre.jpg": `${CDN}/2020/07/pierre.jpg`,
  "team-aileen.jpg": `${CDN}/2024/07/aleen-updated.jpg`,

  // Services
  "service-dentures.jpg": `${CDN}/2025/02/dentures.png`,
  "service-digital-dentures.jpg": `${CDN}/2025/02/Digital-Dentures1-1.png`,
  "service-suction-dentures.jpg": `${CDN}/2025/02/suction-dentures3-1.png`,
  "service-denture-reline.jpg": `${CDN}/2025/02/dentures-reline.png`,
  "service-emergency-repair.jpg": `${CDN}/2025/11/emergency-denture-repair-e1762825012305.webp`,
  "service-immediate-dentures.jpg": `${CDN}/2025/02/immadiate-dentures.png`,
  "service-mouthguards.jpg": `${CDN}/2020/09/custom-mouthguards-sunshine-coast.jpg`,
  "service-copy-dentures.jpg": `${CDN}/2024/08/copy-dentures-at-custom-denture-clinic.webp`,
  "service-overdentures.jpg": `${CDN}/2021/02/affordable-dentures-1.5.jpg`,

  // Intraoral
  "intraoral-scanner.jpg": `${CDN}/2025/11/Intraoral-Scanner-Custom-Dentures-e1762825220911.webp`,

  // Gallery (full-resolution, not thumbnails)
  "gallery-1.jpg": `${CDN}/2024/08/DSC02782.webp`,
  "gallery-2.jpg": `${CDN}/2025/11/why-choose-us-gallery-4.webp`,
  "gallery-3.jpg": `${CDN}/2024/08/ROS07055.webp`,
  "gallery-4.jpg": `${CDN}/2024/08/ROS07065-1.jpg`,
  "gallery-5.jpg": `${CDN}/2025/11/why-choose-us-gallery-3.webp`,
  "gallery-6.jpg": `${CDN}/2024/08/DSC08205-2.webp`,
  "gallery-7.jpg": `${CDN}/2025/11/why-choose-us-gallery-1.webp`,
  "gallery-8.jpg": `${CDN}/2024/08/DSC03288.webp`,
  "gallery-9.jpg": `${CDN}/2024/08/DSC03282.webp`,
  "gallery-10.jpg": `${CDN}/2025/11/why-choose-us-gallery-2.webp`,
  "gallery-11.jpg": `${CDN}/2024/08/DSC03265.webp`,
  "gallery-12.jpg": `${CDN}/2024/08/DSC09296.webp`,
};

const OUT = "public/images";
await mkdir(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(url, tries = 4) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000); // 30s per attempt
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
          Accept: "image/avif,image/webp,image/png,image/*,*/*;q=0.8",
          Referer: "https://www.customdentureclinic.com/",
        },
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (e) {
      lastErr = e;
      if (i < tries - 1) await sleep(800 * (i + 1)); // 0.8s, 1.6s, 2.4s backoff
    }
  }
  throw lastErr;
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

let ok = 0, skip = 0, fail = 0;
const failed = [];

for (const [name, url] of Object.entries(MAP)) {
  const dest = join(OUT, name);
  if (await exists(dest)) {
    console.log(`-- skip (exists)  ${name}`);
    skip++;
    continue;
  }
  try {
    const buf = await fetchWithRetry(url);
    await writeFile(dest, buf);
    console.log(`OK  ${name.padEnd(30)} ${(buf.length / 1024).toFixed(0)} KB`);
    ok++;
  } catch (e) {
    console.warn(`XX  ${name.padEnd(30)} ${e.cause?.code || e.message}`);
    failed.push(name);
    fail++;
  }
}

console.log(`\nDone. ${ok} downloaded, ${skip} already present, ${fail} failed -> ${OUT}/`);
if (failed.length) {
  console.log("Still failed:", failed.join(", "));
  console.log("These are usually transient network drops — just run the script again,");
  console.log("it will skip everything already downloaded and retry only the missing ones.");
  process.exit(1);
}
console.log("All images present. You're good to go.");
