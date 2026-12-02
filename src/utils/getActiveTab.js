// Falls back to the first tab if activeTabId doesn't match any tab
export function getActiveTab(tabs, activeTabId) {
  return tabs.find(tab => activeTabId === tab.id) || tabs[0];
}
