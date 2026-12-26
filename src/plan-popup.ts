import * as d3 from "d3";

const planMap = document.querySelector<HTMLElement>("#plan-map")!;
const mapPanel = document.querySelector<HTMLElement>(".map-panel")!;
const popup = document.querySelector<HTMLElement>("#experiment-popup")!;
const popupStatus = popup.querySelector<HTMLElement>(".experiment-popup-status")!;
const popupTitle = popup.querySelector<HTMLElement>(".experiment-popup-title")!;
const popupExplanation = popup.querySelector<HTMLElement>(".experiment-popup-explanation")!;
const popupLink = popup.querySelector<HTMLAnchorElement>(".experiment-popup-link")!;
const popupClose = popup.querySelector<HTMLElement>(".experiment-popup-close")!;
let pinnedIcon: HTMLElement | null = null;
let hideTimer: ReturnType<typeof setTimeout> | undefined;

const cancelHide = () => clearTimeout(hideTimer);

const positionPopup = (icon: HTMLElement) => {
  const iconBounds = icon.querySelector<HTMLElement>(".icon-badge")!.getBoundingClientRect();
  const panelBounds = mapPanel.getBoundingClientRect();
  const popupBounds = popup.getBoundingClientRect();
  const iconCenterX = iconBounds.left + iconBounds.width / 2 - panelBounds.left;
  const iconBottomY = iconBounds.bottom - panelBounds.top;
  const left = Math.max(12, Math.min(
    iconCenterX - popupBounds.width / 2,
    panelBounds.width - popupBounds.width - 12
  ));
  const preferredTop = iconBottomY + 14;
  const top = preferredTop + popupBounds.height <= panelBounds.height - 12
    ? preferredTop
    : Math.max(12, iconBounds.top - panelBounds.top - popupBounds.height - 14);
  popup.style.left = `${left}px`;
  popup.style.top = `${top}px`;
};
const showPopup = (icon: HTMLElement) => {
  cancelHide();
  const status = icon.dataset.status;
  popupStatus.textContent = status === "done" ? "Completed" : "Planned";
  popupStatus.className = `experiment-popup-status ${status}`;
  popupTitle.textContent = icon.dataset.title ?? "";
  popupExplanation.textContent = icon.dataset.explanation ?? "";
  const href = icon.dataset.href;
  popupLink.hidden = !href;
  if (href) popupLink.setAttribute("href", href);
  else popupLink.removeAttribute("href");
  popup.classList.add("visible");
  popup.setAttribute("aria-hidden", "false");
  positionPopup(icon);
};
const hidePopup = () => {
  popup.classList.remove("visible");
  popup.setAttribute("aria-hidden", "true");
};
const closePopup = () => {
  cancelHide();
  if (pinnedIcon && popup.contains(document.activeElement)) pinnedIcon.focus();
  pinnedIcon = null;
  popup.classList.remove("pinned");
  hidePopup();
};
const scheduleHide = () => {
  cancelHide();
  hideTimer = setTimeout(() => {
    if (!pinnedIcon && !popup.contains(document.activeElement)) hidePopup();
  }, 300);
};
const togglePopup = (icon: HTMLElement) => {
  if (pinnedIcon === icon) {
    closePopup();
    return;
  }
  pinnedIcon = icon;
  popup.classList.add("pinned");
  showPopup(icon);
};

d3.select(planMap)
  .selectAll<HTMLElement, unknown>(".experiment-icon")
  .on("mouseenter", function () {
    if (!pinnedIcon) showPopup(this);
  })
  .on("mouseleave", function () {
    if (!pinnedIcon) scheduleHide();
  })
  .on("focus", function () {
    if (!pinnedIcon) showPopup(this);
  })
  .on("blur", function () {
    if (!pinnedIcon) scheduleHide();
  })
  .on("click", function (event: MouseEvent) {
    event.preventDefault();
    togglePopup(this);
  })
  .on("keydown", function (event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      togglePopup(this);
      if (pinnedIcon === this) (popupLink.hidden ? popupClose : popupLink).focus();
    }
  });
popup.addEventListener("mouseenter", cancelHide);
popup.addEventListener("mouseleave", scheduleHide);
popup.addEventListener("focusin", cancelHide);
popup.addEventListener("focusout", scheduleHide);
popupClose.addEventListener("click", closePopup);
document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape" && popup.classList.contains("visible")) closePopup();
});
