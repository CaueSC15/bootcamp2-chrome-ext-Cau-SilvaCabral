// Listener para quando a extensão é instalada/atualizada
chrome.runtime.onInstalled.addListener(() => {
  // Define um estado inicial 'desligado' no armazenamento local
  chrome.storage.local.set({ isEnabled: false });
  console.log('Leitor Focado instalado. Modo Foco está desligado.');
});