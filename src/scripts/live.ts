/** Plays the small project demos while they are on screen, and counts numbers up once. */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) {
  // Play a demo while its card is on screen, and replay it every few seconds
  const timers = new Map<Element, number>();
  const play = (el: Element) => {
    el.classList.remove("play");
    void (el as HTMLElement).offsetWidth;
    el.classList.add("play");
  };
  const demos = new IntersectionObserver(
    (list) =>
      list.forEach(({ target, isIntersecting }) => {
        clearInterval(timers.get(target));
        if (!isIntersecting) return;
        play(target);
        timers.set(target, window.setInterval(() => play(target), 10000));
      }),
    { threshold: 0.35 },
  );
  document.querySelectorAll("[data-demo]").forEach((s) => demos.observe(s));

  // Numbers count up once. The real value is always in the page.
  const watch = new IntersectionObserver(
    (list) =>
      list.forEach((e) => {
        if (!e.isIntersecting) return;
        watch.unobserve(e.target);
        const text = e.target.textContent ?? "";
        const end = parseInt(text, 10);
        const rest = text.slice(String(end).length);
        const start = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - start) / 1300);
          e.target.textContent = k < 1 ? `${Math.round(end * (1 - (1 - k) ** 3))}${rest}` : text;
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { threshold: 0.8 },
  );
  document.querySelectorAll("[data-count]").forEach((n) => watch.observe(n));
}
export {};
