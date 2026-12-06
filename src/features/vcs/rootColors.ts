/**
 * IDEA's colours for VCS roots (Version Control › Directory Mappings), handed to a project's roots
 * in order. The Log's path filter shows each root as a swatch of its colour. Like GitHub labels,
 * these are content colours: the same in every theme.
 */
const ROOT_COLORS = [
  "#ff6285",
  "#89c398",
  "#6d5ff3",
  "#f2b181",
  "#32e0d9",
  "#fed277",
  "#f95cff",
  "#be906d",
  "#4ff2b7",
  "#a177f4",
  "#3fb3b8",
  "#b979b9",
  "#ecca88",
  "#c9ccd6",
  "#71a17e",
  "#5a4fc9",
] as const;

/** The colour of the root at `index` in the project's root order. */
export function rootColor(index: number): string {
  return ROOT_COLORS[index % ROOT_COLORS.length]!;
}
