/**
 * Initializes accessible mobile navigation toggles for headers that use
 * `data-mobile-menu-toggle` and `data-mobile-menu` attributes.
 */
function initMobileMenus(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-mobile-menu-toggle]");

  buttons.forEach((button) => {
    const targetId = button.getAttribute("aria-controls");
    if (!targetId) return;

    const menu = document.getElementById(targetId);
    if (!menu) return;

    const openIcon = button.querySelector<SVGElement>("[data-icon-open]");
    const closeIcon = button.querySelector<SVGElement>("[data-icon-close]");

    const setOpen = (isOpen: boolean): void => {
      button.setAttribute("aria-expanded", String(isOpen));
      menu.classList.toggle("hidden", !isOpen);
      openIcon?.classList.toggle("hidden", isOpen);
      closeIcon?.classList.toggle("hidden", !isOpen);
    };

    button.addEventListener("click", () => {
      const isCurrentlyOpen = button.getAttribute("aria-expanded") === "true";
      setOpen(!isCurrentlyOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.focus();
      }
    });
  });
}

initMobileMenus();
