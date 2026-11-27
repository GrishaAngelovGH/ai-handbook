/**
 * Color palettes and styling helpers for token chips, pre-tokenizer branches,
 * and rarity classifications, matching Tailwind's light and dark modes.
 */

export const RARITY_CLASSES = {
  common: {
    badge: "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-800/60",
    chip: "text-emerald-800 bg-emerald-50 border-emerald-300 dark:text-emerald-300 dark:bg-emerald-950/50 dark:border-emerald-700/60",
    label: "very common",
  },
  mid: {
    badge: "text-sky-700 bg-sky-50 border-sky-200 dark:text-sky-300 dark:bg-sky-950/40 dark:border-sky-800/60",
    chip: "text-sky-800 bg-sky-50 border-sky-300 dark:text-sky-300 dark:bg-sky-950/50 dark:border-sky-700/60",
    label: "common",
  },
  slow: {
    badge: "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950/40 dark:border-amber-800/60",
    chip: "text-amber-800 bg-amber-50 border-amber-300 dark:text-amber-300 dark:bg-amber-950/50 dark:border-amber-700/60",
    label: "less common",
  },
  rare: {
    badge: "text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-300 dark:bg-rose-950/40 dark:border-rose-800/60",
    chip: "text-rose-800 bg-rose-50 border-rose-300 dark:text-rose-300 dark:bg-rose-950/50 dark:border-rose-700/60",
    label: "rare",
  },
  special: {
    badge: "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-200 dark:text-fuchsia-300 dark:bg-fuchsia-950/40 dark:border-fuchsia-800/60",
    chip: "text-fuchsia-800 bg-fuchsia-50 border-fuchsia-300 dark:text-fuchsia-300 dark:bg-fuchsia-950/50 dark:border-fuchsia-700/60",
    label: "special token",
  },
}

/**
 * Returns the rarity tier, styling classes, and human label for a given token id.
 */
export function getRarity(id, vocabSize) {
  if (vocabSize <= 0) return RARITY_CLASSES.common
  const ratio = id / vocabSize
  if (ratio < 0.15) return RARITY_CLASSES.common
  if (ratio < 0.45) return RARITY_CLASSES.mid
  if (ratio < 0.8) return RARITY_CLASSES.slow
  return RARITY_CLASSES.rare
}

/**
 * Styles for pre-tokenizer regex branches.
 */
export const BRANCH_STYLES = {
  word: "text-indigo-700 bg-indigo-50 border-indigo-200 dark:text-indigo-300 dark:bg-indigo-950/40 dark:border-indigo-800/60",
  "capitalised word": "text-indigo-700 bg-indigo-50 border-indigo-200 dark:text-indigo-300 dark:bg-indigo-950/40 dark:border-indigo-800/60",
  contraction: "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-200 dark:text-fuchsia-300 dark:bg-fuchsia-950/40 dark:border-fuchsia-800/60",
  number: "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950/40 dark:border-amber-800/60",
  punctuation: "text-sky-700 bg-sky-50 border-sky-200 dark:text-sky-300 dark:bg-sky-950/40 dark:border-sky-800/60",
  newlines: "text-teal-700 bg-teal-50 border-teal-200 dark:text-teal-300 dark:bg-teal-950/40 dark:border-teal-800/60",
  "trailing whitespace": "text-slate-600 bg-slate-100 border-slate-200 dark:text-slate-400 dark:bg-slate-900/60 dark:border-slate-800",
  whitespace: "text-slate-600 bg-slate-100 border-slate-200 dark:text-slate-400 dark:bg-slate-900/60 dark:border-slate-800",
}

export function getBranchStyle(label) {
  return (
    BRANCH_STYLES[label] ??
    "text-slate-600 bg-slate-100 border-slate-200 dark:text-slate-400 dark:bg-slate-900/60 dark:border-slate-800"
  )
}
