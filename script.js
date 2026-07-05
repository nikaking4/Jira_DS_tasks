// Content script — renders the Dark Souls style overlay on Jira pages.

const OVERLAY_ID = "ds-overlay";

// Placeholder text. Swap this for real copy once the hooks are verified.
// (Kept as a plain constant so it is injected safely, not from page data.)
const PLACEHOLDER_TEXT = "PLACEHOLDER";

const playSound = () => {
  try {
    chrome.storage.sync.get(["volume"], (result) => {
      const volume = result.volume !== undefined ? result.volume / 100 : 0.75;
      const sound = new Audio(chrome.runtime.getURL("sound.mp3"));
      sound.volume = volume;
      sound.play().catch(() => {});
    });
  } catch {
    /* no-op */
  }
};

const showOverlay = (text, variant = "") => {
  // Only one overlay at a time.
  if (document.getElementById(OVERLAY_ID)) return;

  const container = document.createElement("div");
  container.id = OVERLAY_ID;
  container.innerHTML = `
    <div class="ds-backdrop"></div>
    <div class="ds-content">
      <h1 class="ds-text ${variant ? `ds-text-${variant}` : ""}"></h1>
    </div>
  `;
  // textContent (not innerHTML) so the message can never inject markup.
  container.querySelector(".ds-text").textContent = text;

  document.body.appendChild(container);
  playSound();

  requestAnimationFrame(() => container.classList.add("ds-visible"));

  setTimeout(() => {
    container.classList.remove("ds-visible");
    container.classList.add("ds-hiding");
    setTimeout(() => container.remove(), 600);
  }, 5000);
};

// Listen for detection messages from the (unverified) background hook.
chrome.runtime.onMessage.addListener((message) => {
  if (message?.type === "jira-task-status-change") {
    // Real status is logged for now; overlay shows placeholder text.
    console.log("[DS scaffold] status change received:", message.status);
    showOverlay(PLACEHOLDER_TEXT);
  }
});
