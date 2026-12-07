// CheckMente — saída rápida e exercício de respiração
(function () {
  const $ = (id) => document.getElementById(id);

  // Saída rápida: botão ou tecla Esc três vezes seguidas
  const sair = () => window.location.replace('https://www.google.com.br');
  $('quickExit').addEventListener('click', sair);
  let esc = 0, escTimer;
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    esc += 1; clearTimeout(escTimer); escTimer = setTimeout(() => { esc = 0; }, 1000);
    if (esc >= 3) sair();
  });

  // Respiração guiada 4-4-6 (1 minuto). Sem movimento se "Reduzir animações" estiver ligado.
  const btn = $('breathBtn'), txt = $('breathText'), circle = $('breathCircle');
  const fases = [['Inspire pelo nariz', 4, 'in'], ['Segure o ar', 4, 'hold'], ['Solte devagar pela boca', 6, 'out']];
  let timer = null, fim = 0, i = 0;

  const after = $('breathAfter'), afterMsg = $('breathAfterMsg'), afterActions = $('breathAfterActions'), callLink = $('breathCall');
  const MSG = {
    better: 'Que bom que você se sentiu melhor. Você pode repetir o exercício sempre que precisar.',
    same: 'Tudo bem, às vezes leva mais de uma tentativa. Você pode respirar mais uma vez ou desabafar um pouco.',
    hard: 'Obrigado por contar. Você não precisa passar por isso sozinho(a). Que tal desabafar ou falar com alguém agora?',
  };
  function hideAfter() {
    after.hidden = true; afterMsg.textContent = ''; afterActions.hidden = true; callLink.hidden = true;
    after.querySelectorAll('[data-after]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  }
  after.querySelectorAll('[data-after]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.after;
    after.querySelectorAll('[data-after]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    afterMsg.textContent = MSG[k];
    afterActions.hidden = k === 'better';
    callLink.hidden = k !== 'hard';
  }));

  function parar(msg, concluido) {
    if (concluido) after.hidden = false; else hideAfter();
    clearTimeout(timer); timer = null;
    circle.className = 'breath-circle';
    txt.textContent = msg || 'Toque em começar e acompanhe o ritmo.';
    btn.textContent = 'Começar';
  }
  function passo() {
    if (Date.now() >= fim) return parar('Muito bem. Se quiser, repita mais uma vez.', true);
    const [rotulo, seg, cls] = fases[i % fases.length];
    txt.textContent = rotulo + '…';
    circle.className = 'breath-circle ' + cls;
    circle.style.setProperty('--dur', seg + 's');
    i += 1;
    timer = setTimeout(passo, seg * 1000);
  }
  btn.addEventListener('click', () => {
    if (timer) return parar();
    hideAfter(); i = 0; fim = Date.now() + 60000; btn.textContent = 'Parar'; passo();
  });

  // Privacidade: apagar os próprios desabafos e check-ins
  const pd = $('privacyDelete'), delAsk = $('delAsk'), delBox = $('delConfirm'), delYes = $('delYes'), delNo = $('delNo'), delMsg = $('delMsg');
  const syncDelete = () => { pd.hidden = !(window.CM && window.CM.user); };
  document.addEventListener('checkmente:auth', syncDelete);
  syncDelete();
  delAsk.addEventListener('click', () => { delBox.hidden = false; delAsk.hidden = true; delMsg.textContent = ''; delYes.focus(); });
  delNo.addEventListener('click', () => { delBox.hidden = true; delAsk.hidden = false; delAsk.focus(); });
  delYes.addEventListener('click', async () => {
    const CM = window.CM;
    if (!CM || !CM.supabase || !CM.user) return;
    delYes.disabled = true;
    const uid = CM.user.id;
    const [a, b] = await Promise.all([
      CM.supabase.from('desabafos').delete().eq('user_id', uid),
      CM.supabase.from('checkins').delete().eq('user_id', uid),
    ]);
    delYes.disabled = false; delBox.hidden = true; delAsk.hidden = false;
    if (a.error || b.error) delMsg.textContent = 'Não foi possível apagar agora. Tente de novo.';
    else { delMsg.textContent = 'Registros apagados.'; document.dispatchEvent(new CustomEvent('checkmente:auth')); }
  });
})();
