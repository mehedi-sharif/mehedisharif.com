/* Mobile menu */
const mobileMenu = document.getElementById("menu");
const menuToggle = document.getElementById("burger");
function setMenu(open) {
  mobileMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () =>
  setMenu(!mobileMenu.classList.contains("open")),
);
mobileMenu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));

/* liquid buttons: two blobs behind the label and arrow */
document.querySelectorAll(".cta").forEach((b) => {
  const g = document.createElement("span");
  g.className = "goo";
  g.setAttribute("aria-hidden", "true");
  g.innerHTML = '<i class="gp"></i><i class="gc"></i>';
  b.prepend(g);
  /* liquid only while it moves, so the two shapes sit apart cleanly at rest */
  let off;
  b.addEventListener("mouseenter", () => {
    clearTimeout(off);
    b.classList.add("goo-on");
  });
  b.addEventListener("mouseleave", () => {
    clearTimeout(off);
    off = setTimeout(() => b.classList.remove("goo-on"), 780);
  });
  const fit = () => {
    const L = b.querySelector(".label"),
      A = b.querySelector(".arrow");
    g.querySelector(".gp").style.width = L.offsetWidth + "px";
    g.querySelector(".gc").style.left = 12 + A.offsetLeft + "px";
  };
  const size = new ResizeObserver(fit);
  size.observe(b.querySelector(".label"));
  size.observe(b.querySelector(".arrow"));
  fit();
});

/* Contact drawer */
(() => {
  const drawer = document.getElementById("dw");
  const book = document.getElementById("dwBook");
  const calendar = document.getElementById("dwCalendar");
  let trigger;

  book.addEventListener("click", () => {
    calendar.hidden = !calendar.hidden;
    book.setAttribute("aria-expanded", String(!calendar.hidden));
    if (!calendar.hidden) calendar.focus();
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a[href]");
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !link ||
      drawer.contains(link) ||
      (link.target && link.target !== "_self") ||
      (!link.hasAttribute("data-contact-open") &&
        (link.origin !== location.origin ||
          link.pathname.replace(/\/$/, "") !== "/contact" ||
          link.hash))
    )
      return;
    event.preventDefault();
    if (drawer.open) return;
    trigger = mobileMenu.contains(link) ? menuToggle : link;
    drawer.showModal();
    drawer.getBoundingClientRect();
    requestAnimationFrame(() => {
      if (!drawer.open || drawer.dataset.closing) return;
      document.body.classList.add("dw-open");
      drawer
        .querySelectorAll(".hl")
        .forEach((highlight) => highlight.classList.add("in"));
      window.lenis?.stop();
    });
  });
  async function close() {
    if (!drawer.open || drawer.dataset.closing) return;
    drawer.dataset.closing = "true";
    document.body.classList.remove("dw-open");
    const slide = drawer
      .getAnimations()
      .find((animation) => animation.transitionProperty === "transform");
    if (slide) {
      const duration = slide.effect?.getComputedTiming().endTime ?? 0;
      await Promise.race([
        slide.finished.catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, duration + 50)),
      ]);
    }
    drawer.close();
    delete drawer.dataset.closing;
    window.lenis?.start();
    trigger?.focus({ preventScroll: true });
  }
  document.getElementById("dwX").addEventListener("click", close);
  drawer.addEventListener("cancel", (event) => {
    event.preventDefault();
    void close();
  });
  drawer.addEventListener("click", (event) => {
    if (event.target !== drawer) return;
    const bounds = drawer.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      void close();
  });
})();
