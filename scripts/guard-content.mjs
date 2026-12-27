#!/usr/bin/env node

/**
 * Build-time guard script.
 * Validates public content, components, and pages against banned claims,
 * unverified metrics, fake locations/hubs, pricing, and buzzwords.
 */

import fs from "node:fs";
import path from "node:path";

const SCAN_DIRS = ["src/app", "src/components", "src/content", "src/config"];
const EXTENSIONS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".json"];

// Banned words & patterns in public content
const BANNED_PATTERNS = [
  {
    name: "Metric words adjacent to numbers / percent / multipliers",
    regex: /(?:\d+%\s*(?:CTR|ROAS|CAC|RETENTION|THUMBSTOP|CONV)|(?:CTR|ROAS|CAC|RETENTION|THUMBSTOP|CONV)\s*[:=]?\s*[+~]?\d+(?:\.\d+)?(?:%|x|X)?|\bROAS\s*\d+(?:\.\d+)?x|\bCAC\s*[-+~]?\d+%?)/i,
  },
  {
    name: "Unverified 'verified' label",
    regex: /\bverified\b/i,
  },
  {
    name: "Invented EMEA hub / location",
    regex: /\bEMEA\b/,
  },
  {
    name: "Invented AMER hub / location",
    regex: /\bAMER\b/,
  },
  {
    name: "Hub / Hubs mention",
    regex: /\bHubs?\b/,
  },
  {
    name: "Currency symbols ($, €, £, ₹) indicating price or money",
    allowIn: "src/content/pages/pricing.ts",
    regex: /(?:\$\s*\d|\b\d+\s*\$(?!\{)|[€£₹])/,
  },
  {
    name: "TODO_REAL_DATA placeholder in public code",
    regex: /TODO_REAL_DATA/,
  },
  {
    name: "Banned buzzword: revolutionary",
    regex: /\brevolutionary\b/i,
  },
  {
    name: "Banned buzzword: world-class",
    regex: /\bworld-class\b/i,
  },
  {
    name: "Banned buzzword: best-in-class",
    regex: /\bbest-in-class\b/i,
  },
  {
    name: "Banned buzzword: cutting-edge",
    regex: /\bcutting-edge\b/i,
  },
  {
    name: "Banned buzzword: game-changing",
    regex: /\bgame-changing\b/i,
  },
  {
    name: "Banned buzzword: synergy",
    regex: /\bsynergy\b/i,
  },
  {
    name: "Banned buzzword: supercharge",
    regex: /\bsupercharge\b/i,
  },
  {
    name: "Banned buzzword: affordable / cheap",
    regex: /\b(affordable|cheap)\b/i,
  },
  {
    name: "Banned buzzword: guarantee / guaranteed",
    regex: /\bguarantee(d)?\b/i,
  },
  {
    name: "Banned phrase: trusted by",
    regex: /\btrusted by\b/i,
  },
  {
    name: "Banned claim: #1 / leading agency",
    regex: /(#1\b|\bleading agency\b)/i,
  },
];

function getAllFiles(dirPath, arrayOfFiles = []) {
  if (!fs.existsSync(dirPath)) return arrayOfFiles;
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      const ext = path.extname(fullPath);
      if (EXTENSIONS.includes(ext)) {
        arrayOfFiles.push(fullPath);
      }
    }
  }

  return arrayOfFiles;
}

let hasErrors = false;
const filesToScan = SCAN_DIRS.flatMap((dir) => getAllFiles(dir));

console.log(`[guard-content] Scanning ${filesToScan.length} files...`);

for (const file of filesToScan) {
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Skip comments that cite rules or documents if marked with @guard-ignore
    if (line.includes("@guard-ignore")) continue;

    for (const pattern of BANNED_PATTERNS) {
      if (pattern.allowIn === file) continue;
      if (pattern.regex.test(line)) {
        console.error(
          `[GUARD VIOLATION] ${file}:${i + 1} - ${pattern.name}\n  Line: ${line.trim()}`
        );
        hasErrors = true;
      }
    }
  }
}

if (hasErrors) {
  console.error("\n[guard-content] FAILED: Banned terms or unverified claims found.");
  process.exit(1);
} else {
  console.log("[guard-content] PASSED: All public content conforms to truth and voice rules.");
  process.exit(0);
}
