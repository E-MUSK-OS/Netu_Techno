export const designTokens = {
  concept: "Quiet Luxury Engineering — Living Architectural Blueprint",
  colors: {
    canvas: "#FAF8F4",
    paper: "#FFFFFF",
    stone: "#F3EFE6",
    ink: "#141619",
    inkSecondary: "#4A5058",
    inkMuted: "#7D838B",
    hairline: "#E4DFD3",
    gold: "#C59B27",
    goldDeep: "#9A7611",
    goldSoft: "#F8F2E0",
  },
  typography: {
    display: "var(--font-display)",
    sans: "var(--font-sans)",
    mono: "var(--font-mono)",
  },
  motion: {
    fast: 0.22,
    base: 0.42,
    slow: 0.6,
    ease: [0.22, 1, 0.36, 1] as const,
  },
} as const;
