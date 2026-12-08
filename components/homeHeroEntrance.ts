const sessionKey = "ak_hero_intro_played";
const entranceAttribute = "data-home-entrance";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

let hasPlayedHeroIntro = false;

// Claim a direct Home visit before the browser paints the hero.
export const homeHeroBootstrap = `try {
  if (!sessionStorage.getItem(${JSON.stringify(sessionKey)})) {
    sessionStorage.setItem(${JSON.stringify(sessionKey)}, "1");
    if (location.pathname === "/" && !matchMedia(${JSON.stringify(reducedMotionQuery)}).matches) {
      document.documentElement.setAttribute(${JSON.stringify(entranceAttribute)}, "");
    }
  }
} catch {}`;

export function startHomeHeroEntrance(hero: HTMLElement) {
  if (hasPlayedHeroIntro) return;
  hasPlayedHeroIntro = true;

  const root = document.documentElement;
  if (root.hasAttribute(entranceAttribute)) {
    // Hand off the same CSS animation to this hero without restarting it.
    if (!matchMedia(reducedMotionQuery).matches) {
      hero.setAttribute(entranceAttribute, "");
    }
    root.removeAttribute(entranceAttribute);
    return;
  }

  try {
    if (sessionStorage.getItem(sessionKey)) return;
    sessionStorage.setItem(sessionKey, "1");
    if (!matchMedia(reducedMotionQuery).matches) {
      hero.setAttribute(entranceAttribute, "");
    }
  } catch {
    // If storage is unavailable, keep the hero settled on reloads too.
  }
}

export function settleHomeHeroEntrance(hero: HTMLElement | null) {
  hero?.removeAttribute(entranceAttribute);
}
