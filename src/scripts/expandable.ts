// "Read more" toggles for clamped card content. A toggle is a button with
// data-expand-toggle whose aria-controls points at the clamped element.
const toggles = [
  ...document.querySelectorAll<HTMLButtonElement>("[data-expand-toggle]"),
];
const contentFor = (button: HTMLButtonElement) =>
  document.getElementById(button.getAttribute("aria-controls") ?? "");

// Show a toggle only when its collapsed content is actually truncated. The
// button keeps its space when invisible so collapsed cards stay the same
// height. Call again after showing previously hidden content.
export const updateExpandToggles = () => {
  toggles.forEach((button) => {
    const content = contentFor(button);
    if (!content || content.dataset.expanded === "true") return;
    const truncated = content.scrollHeight > content.clientHeight + 1;
    button.classList.toggle("invisible", !truncated);
    content.dataset.truncated = String(truncated);
  });
};

toggles.forEach((button) =>
  button.addEventListener("click", () => {
    const content = contentFor(button);
    if (!content) return;
    const expanded = content.dataset.expanded !== "true";
    content.dataset.expanded = String(expanded);
    content.dataset.truncated = String(!expanded);
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Show less" : "Read more";
  }),
);

// Tag lists (data-tag-list) are cut to MAX_TAG_ROWS so collapsed cards stay the
// same height; a data-tags-toggle button in the last row reveals the rest.
// Without JavaScript every tag is visible.
const MAX_TAG_ROWS = 2;
const tagLists = [...document.querySelectorAll<HTMLElement>("[data-tag-list]")];

const updateTagList = (list: HTMLElement) => {
  const button = list.querySelector<HTMLButtonElement>("[data-tags-toggle]");
  // Hidden cards can't be measured; they update when they are shown
  if (!button || list.offsetParent === null) return;
  const tags = [...list.querySelectorAll<HTMLElement>("[data-tag]")];
  const overflows = () =>
    new Set(
      [...tags, button].filter((el) => !el.hidden).map((el) => el.offsetTop),
    ).size > MAX_TAG_ROWS;

  tags.forEach((tag) => (tag.hidden = false));
  button.hidden = true;
  if (!overflows()) return;

  const expanded = list.dataset.expanded === "true";
  button.hidden = false;
  button.setAttribute("aria-expanded", String(expanded));
  if (expanded) {
    button.textContent = "Show less";
    return;
  }
  for (let shown = tags.length - 1; shown > 0; shown--) {
    tags[shown].hidden = true;
    button.textContent = `+${tags.length - shown} more`;
    if (!overflows()) break;
  }
};
export const updateTagLists = () => tagLists.forEach(updateTagList);

tagLists.forEach((list) =>
  list.querySelector("[data-tags-toggle]")?.addEventListener("click", () => {
    list.dataset.expanded = String(list.dataset.expanded !== "true");
    updateTagList(list);
  }),
);

const updateAll = () => {
  updateExpandToggles();
  updateTagLists();
};
window.addEventListener("resize", updateAll);
document.fonts.ready.then(updateAll);
updateAll();
