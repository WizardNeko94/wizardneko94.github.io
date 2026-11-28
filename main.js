'use strict';

// Os links e as perguntas funcionam sem JavaScript. Este aprimoramento apenas
// copia a fonte pública de atualizações e informa o resultado de forma acessível.
const copyButton = document.getElementById('copy-feed');
const feed = document.getElementById('update-feed');
const feedback = document.getElementById('copy-feedback');

if (copyButton && feed && feedback) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const address = feed.textContent.trim();
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(address);
      feedback.textContent = 'Endereço copiado. Cole nas configurações de atualização do Sigil.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(feed);
      selection?.removeAllRanges();
      selection?.addRange(range);
      feed.focus();
      feedback.textContent = 'Endereço selecionado. Use Ctrl + C ou a opção Copiar do seu dispositivo.';
    }
  });
}
