# Shortsless

Shortsless is a Chrome extension that hides YouTube Shorts cards, shelves, links, tabs, and filter chips. It works across feeds, subscriptions, search results, recommendations, history, and channel pages, including content YouTube loads as you scroll or navigate.

Regular videos and ordinary text in titles and comments remain visible. You can still open a Shorts video by entering its URL directly.

## Install in Chrome

1. Clone the repository with `gh repo clone hypeoman/shortsless`.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the cloned folder containing `manifest.json`.
4. Reload any open YouTube tabs.

## Test locally

Open [tests/filter.html](tests/filter.html) in Chrome. The page displays `PASS` when the expected elements are hidden or visible, including after simulated page updates.
