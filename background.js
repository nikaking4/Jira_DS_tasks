// Background service worker — Jira detection.
//
// ⚠️  UNVERIFIED / EARLY-STAGE HOOK ⚠️
// This mirrors the request pattern observed in the reference extension, but the
// exact Jira endpoint + payload shape have NOT been confirmed against a live
// instance yet. Treat everything below as a placeholder to validate later:
//   - Is the URL really `/transitions`? (Jira Cloud APIs vary by view/board.)
//   - Is the body always JSON in raw bytes? (Could be chunked / gzipped / formData.)
//   - Is `transition.name` the field that carries the status? (Confirm casing/path.)
// Use chrome://extensions "service worker" console + the DevTools Network tab on a
// real Jira board to verify before relying on this.

const TRANSITION_URL_MARKER = "/transitions";

const decodeRawBody = (requestBody) => {
  try {
    const bytes = requestBody?.raw?.[0]?.bytes;
    if (!bytes) return null;
    return new TextDecoder("utf-8").decode(bytes);
  } catch {
    return null;
  }
};

chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (!details.url.includes(TRANSITION_URL_MARKER)) return;

    const bodyStr = decodeRawBody(details.requestBody);
    if (!bodyStr) return;

    let status = "";
    try {
      const parsed = JSON.parse(bodyStr);
      status = parsed?.transition?.name || "";
    } catch {
      // Body wasn't JSON as assumed — log so we can inspect the real shape.
      console.warn("[DS scaffold] transition body was not JSON:", bodyStr.slice(0, 200));
      return;
    }

    console.log("[DS scaffold] detected transition:", status);
    chrome.tabs
      .sendMessage(details.tabId, { type: "jira-task-status-change", status })
      .catch(() => {});
  },
  { urls: ["https://*.atlassian.net/*"] },
  ["requestBody"],
  
);

chrome.commands.onCommand.addListener(async (command) => {
  console.log(`Command: ${command}`);

  if (command !== "test_animation") return;

  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  const tab = tabs[0];

  if (!tab?.id) return;

  chrome.tabs
    .sendMessage(tab.id, { type: "jira-task-status-change", status: "Done" })
    .catch(() => {});
});
  // TODO (alternative / backup hook): a MutationObserver in the content script
// watching the status button text ("Done") is more resilient to API changes.
// The reference extension used BOTH. Add if the network hook proves flaky.
