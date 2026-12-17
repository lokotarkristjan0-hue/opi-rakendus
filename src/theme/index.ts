// Rakenduse kujundus ühes kohas: värvid, kirjad, vahed ja varjud.
// Stiil: „kleebised" – heledad pinnad, tume kontuur ja kõva nihkega vari.

export const colors = {
  background: "#FBF8F3", // soe paberivalge
  surface: "#FFFFFF",
  ink: "#1E1B2E", // peaaegu must, kontuurid ja põhitekst
  inkSoft: "#5B5872",
  inkFaint: "#9A97AE",
  line: "#E9E4DA",

  primary: "#6B4EFF", // violett – peamised nupud
  primarySoft: "#ECE8FF",
  coral: "#FF6B4A", // tähtajad, hoiatus
  coralSoft: "#FFE7E1",
  mint: "#20B486", // õnnestumine
  mintSoft: "#DDF6EC",
  sun: "#FFC23D", // punktid, seeria
  sunSoft: "#FFF3D1",
  sky: "#3AA6FF",
  skySoft: "#DFF0FF",
};

// Igal ainel on oma värv. Valitakse järjekorras.
export const subjectColors = [
  { main: "#6B4EFF", soft: "#ECE8FF" },
  { main: "#FF6B4A", soft: "#FFE7E1" },
  { main: "#20B486", soft: "#DDF6EC" },
  { main: "#3AA6FF", soft: "#DFF0FF" },
  { main: "#E0A100", soft: "#FFF3D1" },
  { main: "#E2489B", soft: "#FCE3F0" },
];

export const fonts = {
  display: "BricolageGrotesque_800ExtraBold",
  displayMedium: "BricolageGrotesque_600SemiBold",
  body: "PlusJakartaSans_500Medium",
  bodyBold: "PlusJakartaSans_700Bold",
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 10, md: 16, lg: 22, pill: 999 };

// Kõva vari, mis teeb kaardist „kleebise".
export const stickerShadow = (offset = 4, color = colors.ink) =>
  `${offset}px ${offset}px 0px ${color}`;

export const maxContentWidth = 720;
