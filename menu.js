/* ===== MENU: switches the site menu between a row of links and a "Menu" button =====
   Nothing to edit here. When the logo and all the links fit on one line (computers,
   most tablets), the links show as a row. When they don't (phones, or very large text),
   they're tucked behind a "Menu" button that opens them as a list.
   Without this script the Menu button still works, so the site never loses its menu.
   Older browsers that can't do pop-ups are left alone: they show the plain links. */
(function () {
  var header = document.querySelector(".site-header");
  var inner = header && header.querySelector(".wrap");
  var list = header && header.querySelector(".site-menu");
  if (!inner || !list || !("ResizeObserver" in window) || !("popover" in HTMLElement.prototype)) return;

  var lastWidth = 0;

  function update() {
    var wasOpen = list.matches(":popover-open");
    // Leave an open menu alone unless the width really changed (phones fire "resize"
    // when the address bar slides in and out while scrolling)
    if (wasOpen && header.clientWidth === lastWidth) return;
    lastWidth = header.clientWidth;
    // Try the row layout and see whether everything fits
    header.classList.add("is-wide");
    list.removeAttribute("popover");
    var fits = inner.scrollWidth <= inner.clientWidth;
    if (!fits) {
      header.classList.remove("is-wide");
      list.setAttribute("popover", "auto");
      if (wasOpen) list.showPopover();
    }
  }

  // When the menu opens, keep it above the bottom of the screen (it scrolls inside if needed)
  list.addEventListener("toggle", function (event) {
    if (event.newState !== "open") return;
    var top = list.getBoundingClientRect().top;
    list.style.maxHeight = Math.max(160, window.innerHeight - top - 8) + "px";
  });

  // Re-check whenever the header or the logo changes size (window resized, text made
  // bigger or smaller), and when the window is resized
  var observer = new ResizeObserver(update);
  observer.observe(header);
  observer.observe(header.querySelector(".brand"));
  window.addEventListener("resize", update);
  update();
})();
