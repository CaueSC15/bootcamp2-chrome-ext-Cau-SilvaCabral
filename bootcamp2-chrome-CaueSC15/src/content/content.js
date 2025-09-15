// Evita que o script seja injetado múltiplas vezes na mesma página
if (typeof window.focusModeInjected === 'undefined') {
  window.focusModeInjected = true;

  console.log('Leitor Focado ativado nesta página.');

  // Cria um elemento <style> para adicionar o CSS necessário para o efeito
  const style = document.createElement('style');
  style.id = 'focus-mode-style'; // Adiciona um ID para fácil remoção se necessário
  style.textContent = `
    body.focus-mode-enabled > *:not(.focus-highlight) {
        opacity: 0.2 !important;
        transition: opacity 0.3s ease-in-out;
    }
    
    .focus-highlight {
        outline: 2px solid #007bff;
        box-shadow: 0 0 15px rgba(0, 123, 255, 0.5);
        opacity: 1 !important;
        background-color: rgba(230, 247, 255, 0.5);
        border-radius: 4px;
        position: relative;
        z-index: 9999;
        transition: outline 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
    }
  `;
  document.head.appendChild(style);

  // Adiciona a classe ao body para ativar o modo foco
  document.body.classList.add('focus-mode-enabled');

  // Adiciona listeners aos parágrafos
  document.querySelectorAll('p').forEach(p => {
    p.addEventListener('mouseover', () => {
      p.classList.add('focus-highlight');
    });
    p.addEventListener('mouseout', () => {
      p.classList.remove('focus-highlight');
    });
  });
}