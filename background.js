// Слушаем события на установку расширения
chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Intalled");
});
