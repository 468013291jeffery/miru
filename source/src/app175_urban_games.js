/* Optional Urban Secrets activities. Only these authored IDs use this runtime/result policy. */
(function () {
  'use strict';
  if (typeof MG_T === 'undefined' || !window.MG168 || !window.URBAN175_GAMES) return;
  const games = window.URBAN175_GAMES;
  const byId = new Map(games.flatMap(g => [[g.id, g], ['g_' + g.id, g]]));
  const ui = {
    zh: { submit:'提交', reset:'重新排列', choose:'请选择', attempt:'剩余尝试', retry:'还不完全正确。可以修改后重试，或跳过；不影响主线完成。', lose:'尝试已结束，故事继续。', skip:'已跳过，故事继续。', skipButton:'跳过', win:'完成', back:'回到剧情', sort:'按发生顺序点击卡片；可重新排列。', match:'为每张卡片选择对应的目标。', fill_gap:'查看页码，选择缺失的一页。', categorize:'为每张卡片选择分类。', select:'选中所有符合已知事实或要求的卡片。', plan:'选择一个或多个可行安排，也可只保留个人时间。没有唯一正确路线。' },
    en: { submit:'Submit', reset:'Start over', choose:'Choose', attempt:'Attempts left', retry:'Not quite. Edit and retry, or skip; the main story remains available.', lose:'Attempts complete. The story continues.', skip:'Skipped. The story continues.', skipButton:'Skip', win:'Complete', back:'Back to the story', sort:'Click the cards in chronological order. You can start over.', match:'Choose a matching target for each card.', fill_gap:'Read the page numbers and choose the missing page.', categorize:'Choose a category for each card.', select:'Select every card that fits the known facts or requirements.', plan:'Choose one or more feasible plans, or just personal time. There is no single correct route.' },
    ja: { submit:'送信', reset:'並べ直す', choose:'選択してください', attempt:'残りの試行回数', retry:'もう少しです。修正して再試行するか、スキップできます。本編の完了には影響しません。', lose:'試行は終了しました。物語は続きます。', skip:'スキップしました。物語は続きます。', skipButton:'スキップ', win:'完了', back:'物語に戻る', sort:'出来事の順にカードを押してください。並べ直しもできます。', match:'各カードに対応する項目を選んでください。', fill_gap:'ページ番号を見て、欠けたページを選んでください。', categorize:'各カードの分類を選んでください。', select:'分かっている事実や条件に合うカードをすべて選んでください。', plan:'実行できる予定を一つ以上選ぶか、一人の時間だけを残せます。唯一の正解はありません。' },
    ko: { submit:'제출', reset:'다시 배열', choose:'선택하세요', attempt:'남은 시도', retry:'조금 달라요. 수정 후 재시도하거나 건너뛸 수 있어요. 본편 완료에는 영향이 없어요.', lose:'시도가 끝났어요. 이야기는 계속돼요.', skip:'건너뛰었어요. 이야기는 계속돼요.', skipButton:'건너뛰기', win:'완료', back:'이야기로 돌아가기', sort:'시간순으로 카드를 누르세요. 다시 배열할 수 있어요.', match:'각 카드에 맞는 대상을 선택하세요.', fill_gap:'쪽수를 보고 빠진 쪽을 선택하세요.', categorize:'각 카드의 분류를 선택하세요.', select:'알려진 사실이나 요구 사항에 맞는 카드를 모두 선택하세요.', plan:'가능한 일정을 하나 이상 선택하거나 개인 시간만 남겨도 돼요. 유일한 정답은 없어요.' },
    es: { submit:'Enviar', reset:'Reordenar', choose:'Elige', attempt:'Intentos restantes', retry:'Todavía no. Puedes corregir y reintentar, o saltar; la historia principal sigue disponible.', lose:'Intentos terminados. La historia continúa.', skip:'Actividad omitida. La historia continúa.', skipButton:'Saltar', win:'Completado', back:'Volver a la historia', sort:'Pulsa las tarjetas en orden cronológico. Puedes empezar de nuevo.', match:'Elige el destino correspondiente a cada tarjeta.', fill_gap:'Mira los números y elige la página que falta.', categorize:'Elige una categoría para cada tarjeta.', select:'Selecciona todas las tarjetas que coincidan con los hechos o requisitos conocidos.', plan:'Elige uno o varios planes viables, o solo tiempo personal. No hay una única ruta correcta.' }
  };
  function lang() { const l = typeof CL === 'function' ? CL() : 'en'; return ui[l] ? l : 'en'; }
  function el(tag, text) { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; return n; }
  function same(a, b) { return a.length === b.length && b.every((v, i) => v === a[i]); }
  MG_T.urban175 = function (A, G, sub, done) {
    const g = byId.get(G.id); if (!g) { done('skip'); return; }
    const l = lang(), u = ui[l], t = g.l10n[l];
    const kind = g.mechanic === 'sequence' ? 'sort' : g.mechanic;
    let attempts = 0, settled = false, values = [], picked = new Set();
    sub.textContent = t.instructions || u[kind];
    A.replaceChildren();
    // Keep the inherited overlay's skip/return lifecycle, translating its visible controls.
    const overlay = A.closest('.mg60');
    const title = overlay && overlay.querySelector('.mghd b');
    const skip = overlay && overlay.querySelector('[data-mgskip]');
    if (title) title.textContent = '🎮 ' + t.name;
    if (skip) skip.textContent = u.skipButton + ' ›';
    const cards = el('div'), status = el('p'), controls = el('div');
    status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    A.append(cards, status, controls);
    function button(text, action) {
      const b = el('button', text); b.type = 'button'; b.className = 'btn';
      if (action) b.setAttribute('data-urban-action', action);
      b.style = 'margin:4px;min-height:44px;white-space:normal';
      return b;
    }
    function renderCards() {
      cards.replaceChildren();
      if (kind === 'match' || kind === 'categorize') {
        const ids = kind === 'categorize' ? g.categories : g.targets.map((_, i) => i);
        t.items.forEach((text, i) => {
          const label = el('label', text + ' '), select = el('select');
          select.setAttribute('aria-label', text); select.style = 'min-height:44px;max-width:100%;margin:4px';
          const placeholder = el('option', u.choose); placeholder.value = ''; select.appendChild(placeholder);
          t.choices.forEach((choice, j) => { const option = el('option', choice); option.value = String(ids[j]); select.appendChild(option); });
          select.value = values[i] === undefined ? '' : String(values[i]);
          select.addEventListener('change', () => { if (!settled) values[i] = select.value === '' ? undefined : kind === 'match' ? Number(select.value) : select.value; });
          label.appendChild(select); cards.appendChild(label); cards.appendChild(el('br'));
        });
        return;
      }
      if (kind === 'fill_gap') cards.appendChild(el('p', t.items.join(' · ')));
      (kind === 'fill_gap' ? t.choices : t.items).forEach((text, i) => {
        const position = values.indexOf(i);
        const b = button(kind === 'sort' && position >= 0 ? (position + 1) + '. ' + text : text);
        b.setAttribute('data-urban-item', i);
        b.setAttribute('aria-pressed', kind === 'sort' ? position >= 0 : picked.has(i));
        b.disabled = kind === 'sort' && position >= 0;
        b.addEventListener('click', () => {
          if (settled) return;
          if (kind === 'sort') values.push(i);
          else if (kind === 'fill_gap') picked = new Set([i]);
          else if (picked.has(i)) picked.delete(i); else picked.add(i);
          renderCards();
        }); cards.appendChild(b);
      });
    }
    function valid() {
      if (kind === 'plan') return picked.size > 0;
      if (kind === 'fill_gap') return picked.size === 1 && picked.has(g.answer);
      if (kind === 'select') return same([...picked].sort((a,b)=>a-b), [...g.answer].sort((a,b)=>a-b));
      return same(values, g.answer);
    }
    function finish(result) {
      if (settled) return; settled = true;
      // Disable inputs before invoking the inherited result layer.
      A.querySelectorAll && A.querySelectorAll('button,select').forEach(n => { n.disabled = true; });
      done(result);
      const res = overlay && overlay.querySelector('.mgres');
      if (res) {
        const heading = res.querySelector('b'), back = res.querySelector('[data-mgback]');
        if (heading) heading.textContent = result === 'win' ? u.win : u.lose;
        if (back) back.textContent = u.back;
      }
    }
    const submit = button(u.submit, 'submit');
    submit.addEventListener('click', () => {
      if (settled) return;
      attempts++;
      if (valid()) { status.textContent = t.success; finish('win'); }
      else if (attempts >= g.max_attempts) { status.textContent = u.lose; finish('lose'); }
      else status.textContent = u.retry + ' ' + u.attempt + ': ' + (g.max_attempts - attempts);
    });
    if (kind === 'sort') {
      const reset = button(u.reset, 'reset');
      reset.addEventListener('click', () => { if (!settled) { values = []; renderCards(); } }); controls.appendChild(reset);
    }
    controls.appendChild(submit); renderCards(); status.textContent = u.attempt + ': ' + g.max_attempts;
  };
  window.MG168.reg(games.map(g => ({id:g.id, zh:g.l10n.zh.name, en:g.l10n.en.name, tpl:'urban175', a:'', b:'', kw:[], optional:true})));
  if (typeof mgResult === 'function') {
    const inherited = mgResult;
    mgResult = function (th, d, result) {
      const g = d && byId.get(d.id);
      if (!g) return inherited.apply(this, arguments);
      const r = ['win','lose','skip'].includes(result) ? result : 'skip';
      const l = lang(), u = ui[l];
      th.pk = th.pk || {};
      th.pk.optional_game_results = th.pk.optional_game_results || {};
      th.pk.optional_game_results[g.id] = r;
      pkSet(th, 'mg_' + g.id + '_' + r);
      th.pk.mgN = (th.pk.mgN || 0) + 1;
      save();
      // Authored outcomes are observations only; never run injected romance/evidence reward beats.
      return [['n','act',r === 'win' ? g.l10n[l].success : u[r]]];
    };
  }
})();
