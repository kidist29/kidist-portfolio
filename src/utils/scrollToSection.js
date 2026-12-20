/**
 * Smoothly scrolls to a section by ID, accounting for the fixed navbar height
 * without being skewed by CSS reveal transforms.
 */
export function scrollToSection(sectionId, offset = 74) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const top = Math.max(0, target.offsetTop - offset);
  window.scrollTo({ top, behavior: 'smooth' });
}
