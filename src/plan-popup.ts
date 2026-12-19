import * as d3 from "d3";

const planMap = document.querySelector<HTMLElement>("#plan-map")!;
const mapPanel = document.querySelector<HTMLElement>(".map-panel")!;
const popup = document.querySelector<HTMLElement>("#experiment-popup")!;
const popupStatus = popup.querySelector<HTMLElement>(".experiment-popup-status")!;
const popupTitle = popup.querySelector<HTMLElement>(".experiment-popup-title")!;
const popupExplanation = popup.querySelector<HTMLElement>(".experiment-popup-explanation")!;
const popupClose = popup.querySelector<HTMLElement>(".experiment-popup-close")!;
let pinnedIcon: HTMLElement | null = null;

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
  const status = icon.dataset.status;
  popupStatus.textContent = status === "done" ? "Completed" : "Planned";
  popupStatus.className = `experiment-popup-status ${status}`;
  popupTitle.textContent = icon.dataset.title ?? "";
  popupExplanation.textContent = icon.dataset.explanation ?? "";
  popup.classList.add("visible");
  popup.setAttribute("aria-hidden", "false");
  positionPopup(icon);
};
const hidePopup = () => {
  popup.classList.remove("visible");
  popup.setAttribute("aria-hidden", "true");
};
const closePopup = () => {
  pinnedIcon = null;
  popup.classList.remove("pinned");
  hidePopup();
};

d3.select(planMap)
  .selectAll<HTMLElement, unknown>(".experiment-icon")
  .on("mouseenter", function () {
    if (!pinnedIcon) showPopup(this);
  })
  .on("mouseleave", function () {
    if (!pinnedIcon) hidePopup();
  })
  .on("click", function (event: MouseEvent) {
    event.preventDefault();
    if (pinnedIcon === this) {
      closePopup();
      return;
    }
    pinnedIcon = this;
    popup.classList.add("pinned");
    showPopup(this);
  });
popupClose.addEventListener("click", closePopup);
document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape" && popup.classList.contains("visible")) closePopup();
});
