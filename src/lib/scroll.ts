/** Smooth-scrolls to a section by id, leaving the fixed header clear. */
export function scrollToId(id: string): boolean {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  const bar = document.querySelector("header > div");
  const offset = (bar?.getBoundingClientRect().height ?? 64) + 16;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  return true;
}
