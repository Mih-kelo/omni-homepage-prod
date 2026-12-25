/** Motion tokens. Their CSS twins are --ease-enter and --ease-move in styles.css. */
export const EASE_ENTER = [0.22, 1, 0.36, 1] as const;
export const EASE_MOVE = [0.25, 1, 0.5, 1] as const;

/**
 * Entrances fire once, a little after the element clears the bottom edge. The endless top
 * margin counts anything already scrolled past, so a jump down the page never leaves gaps.
 */
export const ONCE = { once: true, margin: "100000px 0px -4% 0px" } as const;
