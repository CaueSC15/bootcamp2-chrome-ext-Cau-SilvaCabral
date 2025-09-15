const toggleSwitch = document.getElementById('toggleSwitch');
const statusText = document.getElementById('statusText');

// Função para injetar o content script
function injectContentScript(tabId) {
    chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['src/content/content.js']
    });
}

// Função para remover o efeito (recarregando a aba)
function removeContentScript(tabId) {
    chrome.tabs.reload(tabId);
}

// Carrega o estado salvo e atualiza o switch quando o popup é aberto
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get(['isEnabled'], (result) => {
        toggleSwitch.checked = !!result.isEnabled;
        updateStatus(!!result.isEnabled);
    });
});

// Listener para a mudança no switch
toggleSwitch.addEventListener('change', () => {
    const isEnabled = toggleSwitch.checked;
    
    // Salva o novo estado
    chrome.storage.local.set({ isEnabled: isEnabled }, () => {
        updateStatus(isEnabled);

        // Age na aba ativa
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const activeTab = tabs[0];
            if (activeTab && activeTab.id) {
                if (isEnabled) {
                    injectContentScript(activeTab.id);
                } else {
                    removeContentScript(activeTab.id);
                }
            }
        });
    });
});

function updateStatus(isEnabled) {
    statusText.textContent = isEnabled ? 'Modo Foco Ligado' : 'Modo Foco Desligado';
}