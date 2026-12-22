/**
 * Initializes accessible mobile navigation toggles and the application
 * module dropdowns in the header.
 */
function initHeaderMenus(): void {
  const mobileButtons = document.querySelectorAll<HTMLButtonElement>("[data-mobile-menu-toggle]");

  mobileButtons.forEach((button) => {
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

  // Desktop & Mobile module switcher dropdowns
  const dropdownToggles = document.querySelectorAll<HTMLButtonElement>(
    "[data-apps-dropdown-toggle], [data-mobile-apps-toggle]",
  );

  dropdownToggles.forEach((button) => {
    const targetId = button.getAttribute("aria-controls");
    if (!targetId) return;

    const panel = document.getElementById(targetId);
    if (!panel) return;

    const chevron = button.querySelector<SVGElement>("[data-apps-chevron]");
    const isDesktopDropdown = button.hasAttribute("data-apps-dropdown-toggle");

    const setOpen = (isOpen: boolean): void => {
      button.setAttribute("aria-expanded", String(isOpen));
      panel.classList.toggle("hidden", !isOpen);
      if (!isDesktopDropdown) {
        panel.classList.toggle("flex", isOpen);
      }
      chevron?.classList.toggle("rotate-180", isOpen);
    };

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const isCurrentlyOpen = button.getAttribute("aria-expanded") === "true";
      setOpen(!isCurrentlyOpen);
    });

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    if (isDesktopDropdown) {
      document.addEventListener("click", (event) => {
        const target = event.target as Node | null;
        if (
          button.getAttribute("aria-expanded") === "true" &&
          target &&
          !panel.contains(target) &&
          !button.contains(target)
        ) {
          setOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          button.focus();
        }
      });
    }
  });
}

initHeaderMenus();
