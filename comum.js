/* Preenche o cabeçalho, a identificação legal e o rodapé a partir de config.js */
(function(){
  const C = window.CFG, $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const BDP = "https://clientebancario.bportugal.pt/";

  // Foto: se existir img/paulo.jpg usa-a, senão mostra as iniciais
  document.querySelectorAll(".avatar").forEach(a => {
    const base = a.dataset.base || "";
    const img = new Image();
    img.alt = C.nome; img.width = 76; img.height = 76;
    img.onload = () => { a.textContent = ""; a.appendChild(img); };
    img.src = base + "img/paulo.jpg";
    a.textContent = C.nome.split(" ").map(p => p[0]).filter((_, i, arr) => i === 0 || i === arr.length - 1).join("");
  });
  document.querySelectorAll("[data-c]").forEach(el => { el.textContent = C[el.dataset.c] || ""; });

  // Identificação curta (topo): firma completa + intermediário de crédito + n.º de registo
  const ident = $("#ident");
  if (ident) ident.innerHTML =
    `<b>${esc(C.firma)}</b> · ${esc(C.categoria)}, registo no Banco de Portugal n.º ${esc(C.registo)} ` +
    `(<a href="${C.linkBdP}" target="_blank" rel="noopener">verificar</a>). ` +
    `O intermediário de crédito não concede crédito: a decisão é sempre da instituição de crédito.`;

  // Informação legal completa: texto oficial da DS, tal como foi fornecido, + deveres gerais
  const legal = $("#legal-txt");
  if (legal) {
    const ligado = esc(C.textoLegal).replace(esc(C.linkBdP), `<a href="${C.linkBdP}" target="_blank" rel="noopener">${esc(C.linkBdP)}</a>`);
    legal.innerHTML = `
    <p>${ligado}</p>
    <p>A atividade de ${esc(C.firma)} como intermediário de crédito está sujeita à supervisão do Banco de Portugal. O intermediário de crédito não pode receber do consumidor quaisquer valores relacionados com a formação, a execução ou o reembolso antecipado dos contratos de crédito.</p>
    <p>Reclamações: <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener">Livro de Reclamações</a> ou Banco de Portugal, através do <a href="${BDP}" target="_blank" rel="noopener">Portal do Cliente Bancário</a>, onde também podes consultar os teus direitos enquanto consumidor de crédito.</p>`;
  }

  const rod = $("#rodape-contacto");
  if (rod) rod.textContent = [C.nome, C.funcao, C.email, C.telefone].filter(Boolean).join(" · ");
})();
