#!/usr/bin/env node

// ═══════════════════════════════════════════════════════════════════════════════
// ANSI color codes
// ═══════════════════════════════════════════════════════════════════════════════

const c = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",

  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  green: "\x1b[32m",
  white: "\x1b[37m",
  gray: "\x1b[90m",

  brightCyan: "\x1b[96m",
  brightMagenta: "\x1b[95m",
  brightYellow: "\x1b[93m",
};

// ═══════════════════════════════════════════════════════════════════════════════
// Configuration
// ═══════════════════════════════════════════════════════════════════════════════

const bio = {
  name: "Enji Kusnadi",
  title: "Front-End Developer",
  location: "Indonesia",
  availableForHire: true,

  socials: {
    github: "https://github.com/enjidev",
    x: "https://x.com/enjidev",
    linkedin: "https://linkedin.com/in/enjidev",
    website: "https://enji.dev",
  },

  skills: ["TypeScript", "React", "Vue", "UI/UX"],
};

// ═══════════════════════════════════════════════════════════════════════════════
// ASCII Art
// ═══════════════════════════════════════════════════════════════════════════════

const asciiArt = [
  "                           +                           ",
  "                       +++++++++                       ",
  "                    +++++++++++++++                    ",
  "                 +++++++++++++++++++++                 ",
  "              +++++++++++++++++++++++++++              ",
  "            +++++++++++++++++++++++++++++++            ",
  "              +++++++++++++++++++++++++++              ",
  "                 +++++++++++++++++++++                 ",
  "                    +++++++++++++++                    ",
  "              ++++     +++++++++     ++++              ",
  "            +++++++++      +     +++++++++             ",
  "              ++++++++++       +++++++++               ",
  "                 ++++++++++ +++++++++                  ",
  "                     +++++++++++++                     ",
  "             ++++       +++++++      ++++              ",
  "            +++++++++      +     +++++++++             ",
  "              ++++++++++       +++++++++               ",
  "                 ++++++++++ +++++++++                  ",
  "                     +++++++++++++                     ",
  "                        +++++++                        ",
  "                           +                           ",
];

// ═══════════════════════════════════════════════════════════════════════════════
// Build info lines
// ═══════════════════════════════════════════════════════════════════════════════

function buildInfoLines() {
  const separator = c.gray + "─".repeat(30) + c.reset;

  const lines = [
    `${c.brightCyan}${c.bold}${bio.name}${c.reset}`,
    separator,
    `${c.brightYellow}Title${c.reset}: ${bio.title}`,
    `${c.brightYellow}Location${c.reset}: ${bio.location}`,
    "",
    `${c.brightMagenta}Website${c.reset}: ${bio.socials.website}`,
    `${c.brightMagenta}GitHub${c.reset}: ${bio.socials.github}`,
    `${c.brightMagenta}LinkedIn${c.reset}: ${bio.socials.linkedin}`,
    `${c.brightMagenta}X${c.reset}: ${bio.socials.x}`,
    "",
    `${c.brightCyan}Skills${c.reset}: ${bio.skills.join(", ")}`,
  ];

  if (bio.availableForHire) {
    lines.push("");
    lines.push(`${c.green}◆  ${c.green}Available for Hire`);
  }

  return lines;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Render side-by-side
// ═══════════════════════════════════════════════════════════════════════════════

function render() {
  const infoLines = buildInfoLines();
  const maxLines = Math.max(asciiArt.length, infoLines.length);
  const artWidth = 60;
  const gap = " ";

  console.log();
  console.log();

  for (let i = 0; i < maxLines; i++) {
    const artLine = asciiArt[i] || "";
    const infoLine = infoLines[i] || "";

    const paddedArt = artLine.padEnd(artWidth);

    console.log(`  ${c.brightCyan}${paddedArt}${c.reset}${gap}${infoLine}`);
  }

  console.log();
  console.log();
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main
// ═══════════════════════════════════════════════════════════════════════════════

render();
