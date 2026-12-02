/* ============================================================
   Utilidades compartidas: cliente, textos, avisos, copiar, prompts.
   ============================================================ */
(function () {
  const C = /^pco/.test(window.DB.SES) ? 'pco' : 'mp';
  document.documentElement.setAttribute('data-client', C);

  const U = { C };
  /* 29-oct (Daniel): la estructura nueva de la práctica (campos tmp, intromp, promptsmp, muromp…) nació en MP y desde el 29-oct (noche) vale también para PCO */
  [].concat(...(window.NIVELES || []).map(n => (n.capitulos || []).map(c => c.tarjetas)), window.TARJETAS || [])
    .flat().forEach(x => { if (!x) return; if (x.tmp) x.t = x.tmp; if (x.intromp) x.intro = x.intromp; if (x.promptsmp) x.prompts = x.promptsmp; if (x.muromp) x.muro = x.muromp; if (x.sinmuromp) delete x.muro; if (x.tipomp) x.tipo = x.tipomp; });
  /* 2-nov (Daniel): «soloMp» = textos que valen SOLO para MP (conceptos del deck N3: skill, agente, conectores, la casa con agentes). PCO no cambia.
     Se aplica a niveles, capítulos (NIVELES y su copia CAPITULOS) y tarjetas. */
  if (C === 'mp') [].concat(window.ESCALERA || [], window.ENCUESTAS || []).forEach(e => { if (e && e.soloMp) Object.assign(e, e.soloMp); });
  if (C === 'mp') [].concat(window.NIVELES || [], ...(window.NIVELES || []).map(n => n.capitulos || []), window.CAPITULOS || [],
    ...(window.NIVELES || []).map(n => (n.capitulos || []).map(c => c.tarjetas || [])).flat(), window.TARJETAS || [])
    .forEach(x => { if (x && x.soloMp) Object.assign(x, x.soloMp); if (x && x.sinTarjetasMp && x.tarjetas) x.tarjetas = x.tarjetas.filter(t => !x.sinTarjetasMp.includes(t.id)); });
  /* 4-nov (Daniel): niveles cuyos capítulos llegan por soloMp (N4 de MP): se agregan a CAPITULOS y TARJETAS */
  if (C === 'mp' && window.CAPITULOS && window.TARJETAS) (window.NIVELES || []).forEach(N => {
    if (!N.capitulos) return;
    /* 14-nov: el nivel 4 tiene capítulos por defecto (PCO) y los de MP en soloMp. Si los de CAPITULOS/TARJETAS no son los de N.capitulos, se reemplazan */
    if (window.CAPITULOS.some(c => c.nivel === N.id)) {
      if (N.capitulos.every(c => window.CAPITULOS.some(x => x.tarjetas === c.tarjetas))) return;
      window.CAPITULOS = window.CAPITULOS.filter(c => c.nivel !== N.id); window.TARJETAS = window.TARJETAS.filter(t => t.nivel !== N.id);
    }
    N.capitulos.forEach(c => { window.CAPITULOS.push(Object.assign({ nivel: N.id }, c)); c.tarjetas.forEach(t => window.TARJETAS.push(Object.assign({ nivel: N.id, capitulo: c.id }, t))); });
  });
  if (C === 'mp' && window.TARJETAS) { const fuera = [].concat(...(window.CAPITULOS || []).map(c => c.sinTarjetasMp || [])); if (fuera.length) window.TARJETAS = window.TARJETAS.filter(t => !fuera.includes(t.id)); }
  /* Capítulos con la estructura nueva (dondemp, nuevomp, habilitamp, minmp), en NIVELES y en su copia CAPITULOS; MP y PCO */
  [].concat(...(window.NIVELES || []).map(n => n.capitulos || []), window.CAPITULOS || []).forEach(x => {
    if (!x) return; if (x.dondemp) x.donde = x.dondemp; if (x.nuevomp) x.nuevo = x.nuevomp; if (x.habilitamp) x.habilita = x.habilitamp; if (x.minmp) x.min = x.minmp;
  });
  /* 29-oct (Daniel): en MP la práctica 1 va en un solo capítulo: el archivo y los pasos 1 y 2a (N2-03, N2-04, N2-05) pasan al inicio de «Un archivo real»,
     para que en «Ahora» se vean todos los pasos juntos y en orden */
  if (window.NIVELES) {
    const caps = [].concat(...window.NIVELES.map(n => n.capitulos || [])), c2 = caps.find(c => c.id === 'n2-c2'), c3 = caps.find(c => c.id === 'n2-c3');
    if (c2 && c3) {
      const mov = ['N2-03', 'N2-04', 'N2-05'], van = c2.tarjetas.filter(x => mov.includes(x.id));
      /* en el mismo arreglo (lo comparten NIVELES y CAPITULOS) */
      for (let i = c2.tarjetas.length - 1; i >= 0; i--) if (mov.includes(c2.tarjetas[i].id)) c2.tarjetas.splice(i, 1);
      c3.tarjetas.unshift(...van);
      /* tarjetas del loop que MP ya no usa (la práctica 2 va en «El loop de su caso», N2-13) */
      const c4 = caps.find(c => c.id === 'n2-c4');
      if (c4) for (let i = c4.tarjetas.length - 1; i >= 0; i--) if (['N2-11', 'N2-12', 'N2-14'].includes(c4.tarjetas[i].id)) c4.tarjetas.splice(i, 1);
      (window.TARJETAS || []).forEach(x => { if (mov.includes(x.id)) x.capitulo = 'n2-c3'; });
    }
  }
  U.$ = s => document.querySelector(s);
  U.v = x => (x && typeof x === 'object' && !Array.isArray(x)) ? x[C] : x;
  U.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  U.DATASETS = 'datasets/' + C + '/';
  U.store = {
    get(k) { try { return localStorage.getItem('iaab:' + window.DB.SES + ':' + k); } catch (e) { return null; } },
    set(k, val) { try { localStorage.setItem('iaab:' + window.DB.SES + ':' + k, val); } catch (e) {} }
  };
  U.tarjeta = id => window.TARJETAS.find(a => a.id === id);
  U.cap = id => window.CAPITULOS.find(c => c.id === id);
  /* «Ahora en la sala»: actual puede ser un capítulo (n1-c3) o una tarjeta (N1-10); el capítulo sale de la tarjeta.
     El orden de las tarjetas es el de contenido.js (N1-00…N1-17 son cronológicos). */
  U.orden = id => window.TARJETAS.findIndex(t => t.id === id);
  U.foco = S => {
    const a = S && S.actual; if (!a) return null;
    const t = U.tarjeta(a); if (t) return { cap: U.cap(t.capitulo), tarjeta: t };
    const c = U.cap(a); return c ? { cap: c, tarjeta: null } : null;
  };
  /* Código visible = el de la miga de pan del deck (campo m); si no tiene, el id */
  U.cod = a => (a && a.m) || (a && a.id) || '';
  U.actLabel = id => { const a = U.tarjeta(id) || U.cap(id); return a ? (a.id.startsWith('N') ? U.cod(a) + ' · ' : 'Nivel 0' + a.nivel + ' · ') + a.t : id; };
  U.TIPOS = { hallazgo: 'Hallazgo', par: 'Sin estructura / con la guía', prompt: 'Prompt', loop: 'Loop' };
  U.dia = iso => { try { const d = new Date(iso); return d.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + U.hora(iso); } catch (e) { return ''; } };
  U.hora = iso => { try { return new Date(iso).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } };

  let toastT;
  U.toast = msg => {
    let t = U.$('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.innerHTML = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1700);
  };
  U.copiar = async text => {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const a = document.createElement('textarea'); a.value = text; a.setAttribute('readonly', '');
      a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select();
      try { document.execCommand('copy'); } catch (_) {}
      a.remove();
    }
    U.toast('<i>✓</i> Copiado. Péguelo en el chat.');
  };
  U.whatsapp = text => window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
  U.errMsg = e => {
    const m = String(e && e.message || e);
    if (/CLAVE_INVALIDA/.test(m)) return 'Clave incorrecta.';
    if (/ACTIVIDAD_CERRADA/.test(m)) return 'Esta actividad todavía no está abierta.';
    if (/ENCUESTA_CERRADA/.test(m)) return 'La encuesta ya se cerró.';
    if (/TEXTO_INVALIDO|check constraint/.test(m)) return 'Revise el texto: no puede ir vacío ni pasar de 4.000 caracteres.';
    if (/Failed to fetch|NetworkError/.test(m)) return 'Sin conexión. Intente de nuevo.';
    if (/OP_DESCONOCIDA/.test(m)) return 'Falta actualizar la base de datos (supabase/002_resultados_en_muro.sql).';
    if (/FALTA_GRABACION/.test(m)) return 'Elija si autoriza o no la grabación de la sesión.';
    if (/iaab_grupos_admin|iaab_grupos_guardar|iaab_mi_grupo|iaab_grupos/.test(m)) return 'Falta actualizar la base de datos (supabase/005_grupos.sql).';
    if (/GRUPOS_INVALIDOS/.test(m)) return 'Los grupos no se pudieron guardar. Vuelva a formarlos.';
    if (/iaab_yo|iaab_lista_participantes|iaab_recuperar|iaab_mis_publicaciones/.test(m)) return 'Falta actualizar la base de datos (supabase/004_identidad.sql).';
    if (/PARTICIPANTE_INVALIDO/.test(m)) return 'No encontramos ese registro. Regístrese de nuevo.';
    if (/iaab_registrar_v2|iaab_consentir|iaab_grabacion/.test(m)) return 'Falta actualizar la base de datos (supabase/003_consentimiento_grabacion.sql).';
    return 'No se pudo completar. Intente de nuevo.';
  };

  /* Autorización de grabación (Ley 1581 de 2012). Si cambia el texto, suba «ver»:
     cada decisión queda guardada con la versión que la persona leyó. */
  U.GRABACION = {
    ver: 'v1 · 2026-10-19',
    resumen: 'Para preparar las memorias del programa grabamos el audio de la sesión con Plaud. Es voluntario: si alguien no lo autoriza, la sesión no se graba y su participación sigue igual.',
    texto: [
      ['Responsable', 'Daniel Restrepo Núñez, facilitador del programa IA-abilities. Contacto: contacto@freaknerd.co.'],
      ['Qué se graba', 'Solo el audio de la sesión, que incluye su voz y lo que diga en ella. La voz es un dato personal según la Ley 1581 de 2012. No se graba video.'],
      ['Para qué', 'Transcribir y resumir la sesión para elaborar las memorias, ajustar el programa y preparar el material de seguimiento de su equipo. No se publica ni se usa para otros fines.'],
      ['Con qué herramienta', 'Plaud. El audio se procesa con proveedores de IA (OpenAI, Google o Microsoft) fuera de Colombia, bajo contratos que les impiden conservarlo o usarlo para entrenar modelos de inteligencia artificial.'],
      ['Por cuánto tiempo', 'Hasta tres meses después de terminar el programa. Luego se borran el audio y la transcripción.'],
      ['Sus derechos', 'Conocer, actualizar, rectificar y suprimir sus datos, y retirar esta autorización cuando quiera, desde este tablero (al pie: «Grabación · cambiar») o escribiendo a contacto@freaknerd.co.'],
      ['Es voluntaria', 'No está obligado a autorizar y no autorizar no afecta su participación. Si una persona no autoriza, el facilitador detiene la grabación.']
    ]
  };
  U.grabacionHtml = () => `<dl class="consent">${U.GRABACION.texto.map(([t, d]) => `<dt>${U.esc(t)}</dt><dd>${U.esc(d)}</dd>`).join('')}</dl><p class="hint">Versión ${U.esc(U.GRABACION.ver)}</p>`;
  U.grabacionPick = (val) => `<div class="pick" role="group" aria-label="Grabación de la sesión">
    <button type="button" data-graba="si" aria-pressed="${val === true}"><span class="k">●</span><span class="td"><span class="t">Autorizo la grabación</span><span class="d">Mi voz puede quedar en el audio de la sesión.</span></span></button>
    <button type="button" data-graba="no" aria-pressed="${val === false}"><span class="k">■</span><span class="td"><span class="t">No autorizo la grabación</span><span class="d">El facilitador verá un aviso para detenerla.</span></span></button></div>`;

  U.ICON_COPY ='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  U.ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>';
  U.ICON_WA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12z"/></svg>';

  /* Prompts copiables: se registran en una lista y los botones guardan el índice */
  U.PROMPTS = [];
  /* 2-dic-2026: **texto** se ve en negrilla resaltada (lo que decidió el facilitador en un ejemplo ya lleno); al copiar o enviar sale sin asteriscos */
  U.sinMarcas = t => String(t || '').replace(/\*\*(.+?)\*\*/gs, '$1');
  U.promptBox = (text, label, cls) => {
    const i = U.PROMPTS.push(U.sinMarcas(text)) - 1;
    return `<div class="prompt ${cls || ''}"><div class="prompt-h"><span>${U.esc(label || 'Prompt')}</span></div>
      <pre>${U.esc(text).replace(/\*\*(.+?)\*\*/gs, '<b class="def">$1</b>')}</pre>
      <div class="prompt-a"><button class="btn" data-copy="${i}">${U.ICON_COPY}Copiar</button>
      <button class="btn alt" data-wa="${i}">${U.ICON_WA}Enviármelo por WhatsApp</button></div></div>`;
  };
  U.ladder = (N) => {
    const on = new Set(N.escalones), asoma = new Set(N.asoma || []);
    return `<div class="ladder" aria-hidden="true">${window.ESCALERA.map(e => `<div class="step ${on.has(e.k) ? 'here' : ''} ${asoma.has(e.k) ? 'on' : ''}" style="--i:${e.k}"></div>`).join('')}</div>
      <div class="ladder-lbl"><span>0 · Buscador</span><span>7 · Piloto automático</span></div>`;
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.copy) U.copiar(U.PROMPTS[+b.dataset.copy]);
    if (b.dataset.wa) U.whatsapp(U.PROMPTS[+b.dataset.wa]);
  });

  /* Resultados de una encuesta, siempre en agregado. El panel (fac) ve además la regla y la sugerencia;
     el muro proyectado no, para no adelantar la discusión. */
  U.resultados = (E, rows, fac) => {
    const esc = U.esc;
    /* Cada barra: porcentaje sobre el total de respuestas y, entre paréntesis, el número de votos */
    const bar = (label, c, n, color) => { const pc = n ? Math.round(100 * c / n) : 0;
      return `<div class="bar"><span>${label}</span><span class="track"><span class="fill" style="display:block;width:${pc}%${color ? ';background:' + color : ''}"></span></span><span class="v">${pc} % <i>(${c})</i></span></div>`; };
    if (E.tipo === 'escalon'){
      const vals = rows.map(r => r.valor && r.valor.escalon).filter(x => x != null);
      const n = vals.length, prom = n ? vals.reduce((a, b) => a + b, 0) / n : 0;
      const sd = n ? Math.sqrt(vals.reduce((a, b) => a + (b - prom) ** 2, 0) / n) : 0;
      const arriba2 = n ? Math.round(100 * vals.filter(x => x >= 2).length / n) : 0;
      return `<div class="stats"><span><b>${n}</b>respuestas</span><span><b>${prom.toFixed(1).replace('.', ',')}</b>promedio</span><span><b>${sd.toFixed(1).replace('.', ',')}</b>dispersión</span><span><b>${arriba2} %</b>en el 2 o arriba</span></div>
        <div class="bars">${window.ESCALERA.map(e => bar(`${e.k} · ${esc(e.t)}`, vals.filter(x => x === e.k).length, n)).join('')}</div>
        ${fac ? `<p class="hint">${n ? (arriba2 >= 80 ? 'El 80 % o más está en el escalón 2 o arriba: pase rápido por los escalones 0 y 1.' : sd >= 1.5 ? 'Dispersión alta: arme mesas mixtas con al menos una persona avanzada.' : 'Grupo parejo: siga el ritmo previsto.') : ''}</p>` : ''}`;
    }
    if (E.tipo === 'semaforo'){
      const casos = rows.map(r => r.valor && r.valor.casos).filter(Boolean);
      return `<div class="stats"><span><b>${casos.length}</b>respuestas</span></div><div class="bars">${window.SEMAFORO[C].map(([txt, col], j) => {
        const c = { v: 0, a: 0, r: 0 }; casos.forEach(cs => { if (c[cs[j]] != null) c[cs[j]]++; });
        const n = Math.max(1, casos.length), acuerdo = Math.max(c.v, c.a, c.r) / n;
        const nota = [fac ? 'regla: ' + { v: 'verde', a: 'amarillo', r: 'rojo', d: 'debate' }[col] : '', casos.length && acuerdo < 0.7 ? 'sin acuerdo: discutir' : ''].filter(Boolean).join(' · ');
        return `<div class="sem-caso"><div class="sem-t">${j + 1}. ${esc(txt)}${nota ? ` <span class="m">· ${nota}</span>` : ''}</div>
          ${['v', 'a', 'r'].map(k => bar({ v: 'Verde', a: 'Amarillo', r: 'Rojo' }[k], c[k], casos.length, `var(--${{ v: 'ok', a: 'warn', r: 'no' }[k]})`)).join('')}</div>`; }).join('')}</div>`;
    }
    if (E.tipo === 'multiple'){
      const ops = rows.map(r => r.valor && r.valor.opcion).filter(x => x != null);
      return `<div class="stats"><span><b>${ops.length}</b>respuestas</span></div><div class="bars">${E.opciones.map((o, j) => bar(esc(o), ops.filter(x => x === j).length, ops.length)).join('')}</div>`;
    }
    return `<div class="posts">${rows.map(r => `<article class="post"><pre>${esc(r.valor && r.valor.texto)}</pre></article>`).join('') || '<p class="hint">Sin respuestas todavía.</p>'}</div>`;
  };

  /* Aviso de modo demo */
  U.demoBanner = () => {
    if (window.DB.MODE !== 'local') return;
    const d = document.createElement('div'); d.className = 'demo-banner';
    d.textContent = 'Modo práctica: los datos viven solo en este navegador.';
    document.body.prepend(d);
  };
  window.U = U;
})();
