export const EmptyBorder = {
  topLeft: "",
  bottomLeft: "",
  vertical: "",
  topRight: "",
  bottomRight: "",
  horizontal: " ",
  bottomT: "",
  topT: "",
  cross: "",
  leftT: "",
  rightT: "",
}

/** Left accent bar — session tools, toasts, autocomplete */
export const SplitBorder = {
  border: ["left" as const],
  customBorderChars: {
    ...EmptyBorder,
    vertical: "▌",
  },
}

/** Full dialog / panel frame */
export const HarusDialogBorder = {
  border: ["top" as const, "bottom" as const, "left" as const, "right" as const],
  customBorderChars: {
    ...EmptyBorder,
    topLeft: "◆",
    topRight: "◆",
    bottomLeft: "◆",
    bottomRight: "◆",
    horizontal: "─",
    vertical: "│",
  },
}

/** Prompt input — signature Harus look */
export const HarusPromptBorder = {
  border: ["top" as const, "bottom" as const],
  customBorderChars: {
    ...EmptyBorder,
    topLeft: "◈",
    topRight: "◈",
    bottomLeft: "◈",
    bottomRight: "◈",
    horizontal: "─",
  },
}

/** Home frame + footer hints */
export const HarusFrameBorder = {
  border: ["top" as const, "bottom" as const],
  customBorderChars: {
    ...EmptyBorder,
    topLeft: "◆",
    topRight: "◆",
    bottomLeft: "◆",
    bottomRight: "◆",
    horizontal: "─",
  },
}

/** Legacy aliases — mapped to Harus variants */
export const SquarePromptBorder = HarusFrameBorder

export const RoundPromptBorder = HarusPromptBorder

export const HarusAccentBorder = SplitBorder
