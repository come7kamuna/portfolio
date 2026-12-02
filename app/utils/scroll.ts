export const smoothScrollTo = (target: number | string, duration = 1000) => {
  const start = window.scrollY;
  const end =
    typeof target === "string"
      ? (document.getElementById(target)?.offsetTop ?? 0)
      : target;
  const distance = end - start;
  const startTime = performance.now();

  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(0, start + distance * ease);
    if (progress < 1) requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
}; 