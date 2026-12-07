// CheckMente — inicia o VLibras (fora do HTML para permitir CSP sem 'unsafe-inline')
// O botão de Libras sempre aparece; o painel só abre quando a pessoa toca nele (aberturas automáticas são desfeitas).
const pequeno = window.matchMedia('(max-width: 768px)').matches;
if (window.VLibras) new window.VLibras.Widget(pequeno ? { rootPath: 'https://vlibras.gov.br/app', position: 'BL' } : 'https://vlibras.gov.br/app');

(function () {
  let gesto = false, timer = null;
  const marcarGesto = (e) => {
    if (!e.target.closest || !e.target.closest('[vw]')) return;
    gesto = true; clearTimeout(timer); timer = setTimeout(() => { gesto = false; }, 1500);
  };
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((ev) => document.addEventListener(ev, marcarGesto, true));

  const root = document.querySelector('[vw]');
  if (!root) return;
  const fecharSeAutomatico = () => {
    const wrapper = root.querySelector('[vw-plugin-wrapper]');
    if (wrapper && wrapper.classList.contains('active') && !gesto) {
      wrapper.classList.remove('active');
      // o VLibras esconde o botão quando o painel abre: devolve o botão para ele continuar visível
      const botao = root.querySelector('[vw-access-button]');
      if (botao) botao.classList.add('active');
    }
  };
  new MutationObserver(fecharSeAutomatico).observe(root, { attributes: true, attributeFilter: ['class'], subtree: true });
  fecharSeAutomatico();
})();
