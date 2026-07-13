/* ===================================================================
   word-ui.js — comportements « Microsoft Word » ajoutés par-dessus
   le moteur d'exercices (editeur-exercice-v2.js doit être chargé avant).
   =================================================================== */

/* ---------- ALIGNEMENT D'UNE PHRASE/LIGNE SÉLECTIONNÉE (pas tout le paragraphe) ----------
   Prévu pour aligner une phrase ou ligne complète à l'intérieur d'un paragraphe
   qui en contient plusieurs (ex. une signature en fin de paragraphe), pas un
   simple mot isolé au milieu d'une phrase : le span devient display:block
   (une « ligne » à lui seul), donc tout ce qu'il contient passe forcément
   à la ligne — c'est ce qui permet à text-align d'avoir un effet visuel réel
   (un span inline n'a pas de boîte propre à l'intérieur de laquelle aligner
   son contenu), au prix de ce saut de ligne avant/après la sélection. */
function alignSelectionOnly(align){
  const sel = window.getSelection();
  if(!sel.rangeCount || sel.isCollapsed){
    toast('Sélectionnez d\'abord une phrase ou une ligne complète');
    return;
  }
  const range = sel.getRangeAt(0);

  const span = document.createElement('span');
  span.className = 'align-selection-' + align;
  span.style.display = 'block';
  span.style.width = '100%';
  span.style.textAlign = align === 'justify' ? 'justify' : align;

  try {
    range.surroundContents(span);
  } catch(e) {
    /* La sélection chevauche partiellement plusieurs éléments (ex. deux
       <b> distincts) : surroundContents() ne peut pas s'appliquer telle
       quelle. On extrait alors le contenu (avec son formatage) et on le
       réinsère dans le span, ce qui reste correct dans ce cas précis. */
    span.appendChild(range.extractContents());
    range.insertNode(span);
  }
  saveSelection();
  updateCount();
  updateToolbarState();
}

/* ---------- Presse-papiers ---------- */
function docCut(){
  restoreSelection();
  editor.focus();
  document.execCommand('cut');
  saveSelection();
  updateCount();
}
function docCopy(){
  restoreSelection();
  editor.focus();
  document.execCommand('copy');
  toast('Copié dans le Presse-papiers');
}
function pasteFromClipboard(){
  restoreSelection();
  editor.focus();
  if(navigator.clipboard && navigator.clipboard.readText){
    navigator.clipboard.readText().then(text => {
      if(!text){ toast('Le Presse-papiers est vide'); return; }
      insertHtmlAtSelection(escapeHtml(text).replace(/\n/g,'<br>'));
    }).catch(() => toast('Collage bloqué par le navigateur — utilisez Ctrl+V'));
  } else {
    toast('Utilisez Ctrl+V pour coller');
  }
}
function selectAllDoc(){
  editor.focus();
  document.execCommand('selectAll');
  saveSelection();
  updateSelectionInfo();
}

/* ---------- Police : tailles réelles en points ---------- */
const FONT_SIZES_PT = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36, 48, 72];
function setFontSizePt(pt){
  /* Même ordre que setFontFamily/cmd() : restaurer la sélection avant le
     focus(), sinon le listener « focusin » écrase savedRange en premier. */
  restoreSelection();
  editor.focus();
  /* Astuce classique : execCommand pose des <font size="7">
     que l'on convertit aussitôt en taille réelle en points. */
  document.execCommand('fontSize', false, '7');
  editor.querySelectorAll('font[size="7"]').forEach(f => {
    f.removeAttribute('size');
    f.style.fontSize = pt + 'pt';
  });
  saveSelection();
  updateCount();
  updateToolbarState();
}
function growFont(direction){
  const current = parseFloat(fontSizeSelect.value) || 11;
  let idx = FONT_SIZES_PT.indexOf(current);
  if(idx === -1){
    idx = FONT_SIZES_PT.findIndex(s => s >= current);
    if(idx === -1) idx = FONT_SIZES_PT.length - 1;
  }
  const next = FONT_SIZES_PT[Math.min(FONT_SIZES_PT.length - 1, Math.max(0, idx + direction))];
  setFontSizePt(String(next));
}
function setFontFamily(family){
  /* La sélection doit être réappliquée AVANT le focus() : sinon, si l'éditeur
     avait perdu le focus (ex. clic sur le sélecteur de police, lui-même hors
     de l'éditeur), focus() replace le curseur au début du document et
     déclenche le listener « focusin », qui écrase savedRange avant que
     restoreSelection() ait pu s'en servir (même piège que cmd()). */
  restoreSelection();
  editor.focus();
  /* Même astuce que setFontSizePt : execCommand pose un <font face="…">,
     un attribut de présentation toujours perdant face à la règle CSS
     globale « * { font-family:… } ». On le convertit en style inline. */
  document.execCommand('fontName', false, family);
  editor.querySelectorAll(`font[face="${family}"]`).forEach(f => {
    f.removeAttribute('face');
    f.style.fontFamily = family;
  });
  saveSelection();
  updateCount();
  updateToolbarState();
}

/* ---------- Galerie de styles ---------- */
function applyStyleCard(tag){
  cmd('formatBlock', tag);
}
function syncStyleGallery(){
  const value = styleSelect.value || '';
  document.querySelectorAll('#styleGallery .style-card').forEach(card => {
    card.classList.toggle('active-tool', card.dataset.block === value);
  });
}
/* Chaque mise à jour de la barre d'outils synchronise aussi la galerie
   et déclenche la vérification en temps réel. */
const _updateToolbarState = updateToolbarState;
updateToolbarState = function(){
  _updateToolbarState();
  syncStyleGallery();
  scheduleLiveVerify();
};

/* ---------- Vérification en temps réel ---------- */
/* Les consignes se cochent toutes seules pendant le travail (debounce).
   La victoire se déclenche automatiquement quand tout est réussi. */
let liveVerifyTimer = null;
function scheduleLiveVerify(){
  clearTimeout(liveVerifyTimer);
  liveVerifyTimer = setTimeout(() => {
    if(!exerciseLoaded) return;
    const cs = curEx().consignes;
    const states = cs.map(c => { try { return c.test(); } catch(e) { return false; } });
    renderConsignes(states);
    updateTutorialHighlight();
    if(states.every(Boolean) && !completed) verify(true);
  }, 700);
}

/* ---------- Mode Tutoriel : fait clignoter le bouton du ruban à utiliser ---------- */
/* S'ajoute au système d'indices 💡 existant, ne le remplace pas. Ne cible que la
   première consigne non validée (une seule à la fois), jamais toutes en même temps. */
let tutorialModeOn = false;

function toggleTutorialMode(){
  tutorialModeOn = !tutorialModeOn;
  const pill = document.getElementById('tutorialPill');
  pill.classList.toggle('on', tutorialModeOn);
  document.getElementById('tutorialLabel').textContent =
    'Mode tutoriel : ' + (tutorialModeOn ? 'Activé' : 'Désactivé');
  updateTutorialHighlight();
}

function clearTutorialHighlight(){
  document.querySelectorAll('.tutorial-blink').forEach(el => el.classList.remove('tutorial-blink'));
}

/* Recalcule quel(s) bouton(s) doivent clignoter, à partir de lastStates (déjà tenu
   à jour par renderConsignes() — on ne relance jamais c.test() ici). */
function updateTutorialHighlight(){
  if(!tutorialModeOn || !exerciseLoaded){ clearTutorialHighlight(); return; }
  if(!lastStates || lastStates.length === 0){ clearTutorialHighlight(); return; }
  const idx = lastStates.findIndex(ok => !ok);
  if(idx === -1){ clearTutorialHighlight(); return; } // tout est validé
  const consigne = curEx().consignes[idx];
  const targets = (consigne && consigne.targets) || [];
  const wanted = new Set();
  targets.forEach(sel => {
    let el = null;
    try { el = document.querySelector(sel); } catch(e) { el = null; }
    if(!el) return;
    const pane = el.closest('.tabpane');
    if(pane && pane.classList.contains('hidden')){
      if(pane.id === 'tab-tabletools'){
        /* Onglet contextuel (n'apparaît que si le curseur est déjà dans un tableau) :
           on ne le force pas, sinon syncTableToolsVisibility() le referme aussitôt
           dès le prochain évènement de sélection (conflit avec cette logique). */
        if(tableToolsTab.classList.contains('hidden')) return;
        showTab('tabletools', tableToolsTab);
      } else {
        const tabName = pane.id.replace('tab-', '');
        const tabBtn = document.querySelector(`.tab[onclick*="${tabName}"]`);
        if(tabBtn) showTab(tabName, tabBtn);
      }
    }
    wanted.add(el);
  });
  document.querySelectorAll('.tutorial-blink').forEach(el => {
    if(!wanted.has(el)) el.classList.remove('tutorial-blink');
  });
  wanted.forEach(el => el.classList.add('tutorial-blink'));
}

const _updateCount = updateCount;
updateCount = function(){
  _updateCount();
  scheduleLiveVerify();
};

/* ---------- Afficher tout (¶) ---------- */
function toggleMarks(){
  const on = editor.classList.toggle('show-marks');
  document.getElementById('btnMarks').classList.toggle('active-tool', on);
}

/* ---------- Enregistrer / enregistrement automatique ---------- */
/* Une clé de sauvegarde par niveau + exercice : changer d'exercice
   n'écrase plus le travail d'un autre. */
function saveKey(){ return `miniword-doc-${currentLevel}-${currentEx}`; }
let autosaveOn = false, autosaveInt = null;
function doSave(silent){
  try {
    localStorage.setItem(saveKey(), JSON.stringify({
      html: editor.innerHTML,
      date: new Date().toISOString()
    }));
  } catch(e) { /* stockage indisponible : on garde le comportement visuel */ }
  const saved = document.getElementById('docSaved');
  saved.textContent = '• Enregistré';
  setTimeout(() => { saved.textContent = ''; }, 3000);
  if(!silent) toast('Document enregistré 💾');
}
function toggleAutosave(){
  autosaveOn = !autosaveOn;
  const pill = document.getElementById('autosavePill');
  pill.classList.toggle('on', autosaveOn);
  document.getElementById('asLabel').textContent =
    'Enregistrement automatique : ' + (autosaveOn ? 'Activé' : 'Désactivé');
  clearInterval(autosaveInt);
  if(autosaveOn){
    autosaveInt = setInterval(() => doSave(true), 30000);
    doSave(true);
    toast('Enregistrement automatique activé');
  }
}
function readSaved(){
  try {
    const data = JSON.parse(localStorage.getItem(saveKey()));
    return data && data.html ? data : null;
  } catch(e) { return null; }
}
function openSaved(){
  const data = readSaved();
  if(!data){ toast('Aucune sauvegarde pour cet exercice'); return; }
  editor.innerHTML = data.html;
  exerciseLoaded = true;
  updateCount();
  updateDocumentChrome();
  toast('Travail restauré depuis la dernière sauvegarde');
}
/* Au chargement d'un exercice, proposer de reprendre la sauvegarde. */
const _loadExercise = loadExercise;
loadExercise = function(){
  _loadExercise();
  const data = readSaved();
  if(data && confirm('Une sauvegarde existe pour cet exercice.\nReprendre où vous en étiez ?')){
    editor.innerHTML = data.html;
    updateCount();
    updateDocumentChrome();
    toast('Travail restauré 💾');
  }
};

/* ---------- Backstage (onglet Fichier) ---------- */
function toggleBackstage(open){
  const bs = document.getElementById('backstage');
  bs.classList.toggle('open', open);
  if(open) renderBackstageHome();
}
function renderBackstageInfo(){
  const t = editor.innerText.trim();
  const words = t ? t.split(/\s+/).length : 0;
  const student = studentNameInput.value.trim() || '—';
  const cards = [
    ['Document', exerciseLoaded ? curEx().name : 'Document1'],
    ['Niveau', levelLabels[currentLevel]],
    ['Auteur (élève)', student],
    ['Statistiques', `${words} mot${words>1?'s':''} · ${t.length} caractère${t.length>1?'s':''}`],
    ['Temps écoulé', timeStr()],
    ['Dernière modification', new Date().toLocaleString('fr-CH')]
  ];
  document.getElementById('bsBody').innerHTML =
    '<h2>Informations</h2><div class="bs-cards">' +
    cards.map(([label, value]) =>
      `<div class="bs-card"><div class="bc-label">${label}</div><div class="bc-value">${escapeHtml(String(value))}</div></div>`
    ).join('') + '</div>';
}
function bsAction(action){
  switch(action){
    case 'home': renderBackstageHome(); return;
    case 'info': renderBackstageInfo(); return;
    case 'new': toggleBackstage(false); prepareExercise(); toast('Nouveau document — cliquez sur « Charger » pour démarrer'); return;
    case 'open': toggleBackstage(false); openSaved(); return;
    case 'save': toggleBackstage(false); doSave(); return;
    case 'export': toggleBackstage(false); exportDoc(); return;
    case 'print': toggleBackstage(false); setTimeout(() => window.print(), 150); return;
  }
}

/* ---------- Titre du document dans la barre de titre ---------- */
const _updateDocumentChrome = updateDocumentChrome;
updateDocumentChrome = function(){
  _updateDocumentChrome();
  document.getElementById('docTitleName').textContent =
    exerciseLoaded ? curEx().name : 'Document1';
  /* Les textes personnalisés par l'élève (en-tête / pied) priment
     sur les valeurs automatiques. */
  Object.entries(hfCustom).forEach(([id, val]) => {
    if(val) document.getElementById(id).textContent = val;
  });
};

/* ---------- Mini-barre d'outils flottante (à la sélection) ---------- */
const miniToolbar = document.getElementById('miniToolbar');
function showMiniToolbar(){
  const sel = window.getSelection();
  if(!sel || sel.isCollapsed || !sel.rangeCount) return hideMiniToolbar();
  if(!editor.contains(sel.anchorNode)) return hideMiniToolbar();
  if(sel.toString().trim() === '') return hideMiniToolbar();
  const rect = sel.getRangeAt(0).getBoundingClientRect();
  if(!rect.width && !rect.height) return hideMiniToolbar();
  miniToolbar.classList.add('open');
  const mtRect = miniToolbar.getBoundingClientRect();
  let top = rect.top - mtRect.height - 8;
  if(top < 44) top = rect.bottom + 8;
  let left = rect.left + rect.width / 2 - mtRect.width / 2;
  left = Math.max(8, Math.min(left, window.innerWidth - mtRect.width - 8));
  miniToolbar.style.top = top + 'px';
  miniToolbar.style.left = left + 'px';
}
function hideMiniToolbar(){
  miniToolbar.classList.remove('open');
}
editor.addEventListener('mouseup', () => setTimeout(showMiniToolbar, 10));
editor.addEventListener('keyup', e => {
  if(e.shiftKey || e.key === 'Shift') setTimeout(showMiniToolbar, 10);
  else if(window.getSelection()?.isCollapsed) hideMiniToolbar();
});
document.addEventListener('mousedown', e => {
  if(!e.target.closest('.mini-toolbar') && !e.target.closest('#editor')) hideMiniToolbar();
});

/* ---------- Menu contextuel (clic droit) ---------- */
const contextMenu = document.getElementById('contextMenu');
const cmTableSection = document.getElementById('cmTableSection');
const cmTableSep1 = document.getElementById('cmTableSep1');
editor.addEventListener('contextmenu', e => {
  e.preventDefault();
  saveSelection();
  hideMiniToolbar();
  /* Clic droit dans une cellule de tableau (y compris dans une sélection
     multi-cellules) : on ajoute les actions spécifiques au tableau,
     en plus du menu générique (couper/copier/coller...). On teste le point
     de clic réel (elementFromPoint) plutôt que la sélection courante : un
     clic droit ne replace pas toujours le curseur de façon fiable avant que
     l'événement contextmenu ne soit traité. */
  const pointTarget = document.elementFromPoint(e.clientX, e.clientY);
  const cellAtPoint = pointTarget && pointTarget.closest ? pointTarget.closest('td,th') : null;
  const inTable = cellRangeSelection.length > 1 || !!cellAtPoint;
  cmTableSection.classList.toggle('hidden', !inTable);
  cmTableSep1.classList.toggle('hidden', !inTable);
  /* Sélection multi-cellules active (glisser, ou sélecteur ligne/colonne/tableau) :
     propose la fusion par sélection plutôt que les fusions directionnelles, qui
     n'ont pas vraiment de sens sur un groupe de cellules quelconque. */
  const multiSelected = cellRangeSelection.length > 1;
  document.getElementById('cmMergeRange').classList.toggle('hidden', !multiSelected);
  document.getElementById('cmMergeRight').classList.toggle('hidden', multiSelected);
  document.getElementById('cmMergeDown').classList.toggle('hidden', multiSelected);
  contextMenu.classList.add('open');
  const rect = contextMenu.getBoundingClientRect();
  contextMenu.style.left = Math.min(e.clientX, window.innerWidth - rect.width - 8) + 'px';
  contextMenu.style.top = Math.min(e.clientY, window.innerHeight - rect.height - 8) + 'px';
});
function hideContextMenu(){
  contextMenu.classList.remove('open');
}
document.addEventListener('mousedown', e => {
  if(!e.target.closest('.context-menu')) hideContextMenu();
});

/* ---------- Sélection multi-cellules par glisser-déposer (façon Word) ---------- */
let cellRangeAnchor = null;
let cellRangeTable = null;
let cellRangeMoved = false;
let cellRangeSelection = [];
function clearCellRangeSelection(){
  cellRangeSelection.forEach(c => c.classList.remove('cell-range-selected'));
  cellRangeSelection = [];
}
function cellBounds(cell){
  const rowIndex = cell.parentElement.rowIndex;
  const colIndex = getCellVisualIndex(cell);
  return {
    r1: rowIndex, r2: rowIndex + Number(cell.rowSpan || 1) - 1,
    c1: colIndex, c2: colIndex + Number(cell.colSpan || 1) - 1
  };
}
function selectCellRange(table, cellA, cellB){
  clearCellRangeSelection();
  const a = cellBounds(cellA), b = cellBounds(cellB);
  const r1 = Math.min(a.r1, b.r1), r2 = Math.max(a.r2, b.r2);
  const c1 = Math.min(a.c1, b.c1), c2 = Math.max(a.c2, b.c2);
  const selected = [];
  [...table.rows].forEach(row => {
    [...row.cells].forEach(cell => {
      const bd = cellBounds(cell);
      if(bd.r1 <= r2 && bd.r2 >= r1 && bd.c1 <= c2 && bd.c2 >= c1) selected.push(cell);
    });
  });
  cellRangeSelection = selected;
  selected.forEach(c => c.classList.add('cell-range-selected'));
  return selected;
}
editor.addEventListener('mousedown', e => {
  if(resizeState) return;
  clearCellRangeSelection();
  const cell = e.target.closest('td,th');
  if(!cell || !editor.contains(cell) || cell.classList.contains('column-resize-target') || cell.classList.contains('row-resize-target')){
    cellRangeAnchor = null;
    cellRangeTable = null;
    return;
  }
  cellRangeAnchor = cell;
  cellRangeTable = cell.closest('table');
  cellRangeMoved = false;
});
editor.addEventListener('mousemove', e => {
  if(!cellRangeAnchor || resizeState) return;
  if(e.buttons !== 1){ cellRangeAnchor = null; cellRangeTable = null; return; }
  const cell = e.target.closest('td,th');
  if(!cell || cell.closest('table') !== cellRangeTable) return;
  if(cell === cellRangeAnchor && !cellRangeMoved) return;
  cellRangeMoved = true;
  selectCellRange(cellRangeTable, cellRangeAnchor, cell);
  /* La sélection texte native ne peut pas franchir proprement les
     frontières de cellules : on la réduit à un curseur dans la cellule
     survolée pour garder le reste de l'UI (infos tableau, ruban) cohérent,
     et on laisse la classe .cell-range-selected porter le surlignage visuel. */
  const range = document.createRange();
  range.selectNodeContents(cell);
  range.collapse(true);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  saveSelection();
});
document.addEventListener('mouseup', () => {
  if(cellRangeAnchor && !cellRangeMoved) clearCellRangeSelection();
  cellRangeAnchor = null;
  cellRangeTable = null;
  cellRangeMoved = false;
});

/* ---------- Sélecteurs de ligne / colonne / tableau entier (façon Word) ---------- */
/* Survoler la marge gauche d'une ligne, la marge haute d'une colonne, ou le coin
   haut-gauche du tableau fait apparaître une flèche/poignée cliquable qui
   sélectionne toute la ligne / colonne / le tableau — en peuplant cellRangeSelection
   via selectCellRange(), exactement comme la sélection par glisser existante, pour
   que la mise en forme groupée (cmd()) et Suppr/Retour arrière en profitent aussi. */
const tableRowSelectorEl = document.getElementById('tableRowSelector');
const tableColSelectorEl = document.getElementById('tableColSelector');
const tableMoveHandleEl = document.getElementById('tableMoveHandle');
let hoverRowSelectorRow = null;
let hoverColSelectorTable = null, hoverColSelectorIndex = -1;
let hoverMoveHandleTable = null;

function hideTableSelectors(){
  tableRowSelectorEl.classList.add('hidden');
  tableColSelectorEl.classList.add('hidden');
  tableMoveHandleEl.classList.add('hidden');
  hoverRowSelectorRow = null;
  hoverColSelectorTable = null; hoverColSelectorIndex = -1;
  hoverMoveHandleTable = null;
}
function findRowAtY(table, y){
  return [...table.rows].find(row => {
    const r = row.getBoundingClientRect();
    return y >= r.top && y <= r.bottom;
  }) || null;
}
function findVisualColumnAtX(table, x){
  const firstRow = table.rows[0];
  if(!firstRow) return -1;
  let visualIndex = 0;
  for(const cell of firstRow.cells){
    const r = cell.getBoundingClientRect();
    const span = Number(cell.colSpan || 1);
    if(x >= r.left && x <= r.right) return visualIndex;
    visualIndex += span;
  }
  return -1;
}
function updateTableSelectorHandles(event){
  if(resizeState || cellRangeAnchor){ hideTableSelectors(); return; }
  const shellRect = pageShell.getBoundingClientRect();
  const GUTTER = 16, GAP = 2, CORNER = 18;
  const tables = [...editor.querySelectorAll('table')];
  for(const table of tables){
    const tRect = table.getBoundingClientRect();
    /* Poignée de tableau entier : coin haut-gauche, légèrement à l'extérieur
       (zone la plus spécifique -> testée en premier, naturellement disjointe
       des deux autres zones puisqu'elle exige x < table.left ET y < table.top). */
    if(event.clientX >= tRect.left - CORNER && event.clientX <= tRect.left - GAP &&
       event.clientY >= tRect.top - CORNER && event.clientY <= tRect.top - GAP){
      hideTableSelectors();
      hoverMoveHandleTable = table;
      tableMoveHandleEl.style.left = `${tRect.left - shellRect.left - CORNER}px`;
      tableMoveHandleEl.style.top = `${tRect.top - shellRect.top - CORNER}px`;
      tableMoveHandleEl.classList.remove('hidden');
      return;
    }
    /* Sélecteur de ligne : marge gauche, sur la hauteur de la ligne survolée. */
    if(event.clientX >= tRect.left - GUTTER && event.clientX <= tRect.left - GAP &&
       event.clientY >= tRect.top && event.clientY <= tRect.bottom){
      const row = findRowAtY(table, event.clientY);
      if(row){
        hideTableSelectors();
        hoverRowSelectorRow = row;
        const rRect = row.getBoundingClientRect();
        tableRowSelectorEl.style.left = `${tRect.left - shellRect.left - GUTTER}px`;
        tableRowSelectorEl.style.top = `${rRect.top - shellRect.top}px`;
        tableRowSelectorEl.style.height = `${rRect.height}px`;
        tableRowSelectorEl.classList.remove('hidden');
        return;
      }
    }
    /* Sélecteur de colonne : marge haute, sur la largeur de la colonne survolée. */
    if(event.clientY >= tRect.top - GUTTER && event.clientY <= tRect.top - GAP &&
       event.clientX >= tRect.left && event.clientX <= tRect.right){
      const colIndex = findVisualColumnAtX(table, event.clientX);
      if(colIndex !== -1){
        const refCell = findCellAtVisualIndex(table.rows[0], colIndex);
        if(refCell){
          hideTableSelectors();
          hoverColSelectorTable = table;
          hoverColSelectorIndex = colIndex;
          const cRect = refCell.getBoundingClientRect();
          tableColSelectorEl.style.left = `${cRect.left - shellRect.left}px`;
          tableColSelectorEl.style.top = `${tRect.top - shellRect.top - GUTTER}px`;
          tableColSelectorEl.style.width = `${cRect.width}px`;
          tableColSelectorEl.classList.remove('hidden');
          return;
        }
      }
    }
  }
  hideTableSelectors();
}
editor.addEventListener('mousemove', updateTableSelectorHandles);
editor.addEventListener('mouseleave', () => { if(!resizeState) hideTableSelectors(); });
document.addEventListener('mousedown', e => {
  if(!e.target.closest('.table-row-selector,.table-col-selector,.table-move-handle')) hideTableSelectors();
});

/* Termine une sélection déclenchée par un sélecteur ligne/colonne/tableau :
   même geste de repli que la sélection par glisser (curseur natif collapsé
   dans la dernière cellule) + rafraîchit le contexte tableau du ruban, puisque
   ces clics partent de l'extérieur de #editor et ne passent pas par son
   listener mouseup habituel. */
function finalizeCellRangeSelection(selected){
  if(!selected || !selected.length) return;
  editor.focus();
  const lastCell = selected[selected.length - 1];
  const range = document.createRange();
  range.selectNodeContents(lastCell);
  range.collapse(true);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  saveSelection();
  updateSelectionInfo();
  updateCursorInfo();
  syncTableToolsVisibility();
  updateTableContextInfo();
  syncTableStyleSelect();
  updateToolbarState();
  hideTableSelectors();
}
tableRowSelectorEl.addEventListener('click', () => {
  if(!hoverRowSelectorRow) return;
  const row = hoverRowSelectorRow;
  const table = row.closest('table');
  const cells = [...row.cells];
  if(!table || !cells.length) return;
  finalizeCellRangeSelection(selectCellRange(table, cells[0], cells[cells.length - 1]));
});
tableColSelectorEl.addEventListener('click', () => {
  if(!hoverColSelectorTable || hoverColSelectorIndex === -1) return;
  const table = hoverColSelectorTable;
  const first = findCellAtVisualIndex(table.rows[0], hoverColSelectorIndex);
  let last = null;
  for(let i = table.rows.length - 1; i >= 0 && !last; i--){
    last = findCellAtVisualIndex(table.rows[i], hoverColSelectorIndex);
  }
  if(!first || !last) return;
  finalizeCellRangeSelection(selectCellRange(table, first, last));
});
tableMoveHandleEl.addEventListener('click', () => {
  if(!hoverMoveHandleTable) return;
  const table = hoverMoveHandleTable;
  const firstRow = table.rows[0], lastRow = table.rows[table.rows.length - 1];
  if(!firstRow || !lastRow || !firstRow.cells.length || !lastRow.cells.length) return;
  const first = firstRow.cells[0];
  const last = lastRow.cells[lastRow.cells.length - 1];
  finalizeCellRangeSelection(selectCellRange(table, first, last));
});

/* ---------- Fusionner par sélection (façon Word : sélectionner plusieurs
   cellules puis Fusionner, plutôt que purement directionnel cellule par
   cellule comme mergeCellRight()/mergeCellDown()) ---------- */
function mergeCellRange(){
  if(cellRangeSelection.length <= 1){
    toast('Sélectionnez plusieurs cellules (glisser, ou un sélecteur de ligne/colonne/tableau) pour les fusionner');
    return;
  }
  const table = cellRangeSelection[0].closest('table');
  if(!table) return;
  let r1 = Infinity, r2 = -Infinity, c1 = Infinity, c2 = -Infinity;
  cellRangeSelection.forEach(cell => {
    const b = cellBounds(cell);
    r1 = Math.min(r1, b.r1); r2 = Math.max(r2, b.r2);
    c1 = Math.min(c1, b.c1); c2 = Math.max(c2, b.c2);
  });
  /* Cellule survivante = celle en haut à gauche du rectangle englobant. */
  const targetCell = cellRangeSelection.find(c => {
    const b = cellBounds(c);
    return b.r1 === r1 && b.c1 === c1;
  }) || cellRangeSelection[0];
  const others = cellRangeSelection.filter(c => c !== targetCell);
  /* Concatène le contenu de toutes les cellules, même logique que
     mergeCellRight()/mergeCellDown() : on ignore le contenu vide (<br> seul). */
  let html = (targetCell.innerHTML || '').trim();
  if(html === '<br>') html = '';
  others.forEach(cell => {
    const part = (cell.innerHTML || '').trim();
    if(part && part !== '<br>') html = html ? `${html}<br>${part}` : part;
  });
  targetCell.innerHTML = html || '<br>';
  targetCell.colSpan = (c2 - c1) + 1;
  targetCell.rowSpan = (r2 - r1) + 1;
  others.forEach(cell => cell.remove());
  clearCellRangeSelection();
  updateCount();
  toast('Cellules fusionnées');
}

/* ---------- Navigation clavier Tab / Maj+Tab entre cellules ---------- */
function focusCellSelectAll(cell){
  /* Comme dans Word/Excel : Tab sélectionne tout le contenu de la cellule
     de destination, prêt à être remplacé par la frappe suivante. */
  if(!cell) return;
  const range = document.createRange();
  range.selectNodeContents(cell);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  saveSelection();
}
function nextCellInTable(cell, backwards){
  const row = cell.parentElement;
  if(backwards){
    let prev = cell.previousElementSibling;
    while(prev && !/^(TD|TH)$/.test(prev.tagName)) prev = prev.previousElementSibling;
    if(prev) return prev;
    let prevRow = row.previousElementSibling;
    while(prevRow && prevRow.tagName !== 'TR') prevRow = prevRow.previousElementSibling;
    return prevRow ? prevRow.cells[prevRow.cells.length - 1] : null;
  }
  let next = cell.nextElementSibling;
  while(next && !/^(TD|TH)$/.test(next.tagName)) next = next.nextElementSibling;
  if(next) return next;
  let nextRow = row.nextElementSibling;
  while(nextRow && nextRow.tagName !== 'TR') nextRow = nextRow.nextElementSibling;
  return nextRow ? nextRow.cells[0] : null;
}
editor.addEventListener('keydown', e => {
  /* Suppr/Retour arrière avec une sélection multi-cellules active : on vide
     le contenu des cellules sélectionnées, comme Word (pas de suppression
     des cellules elles-mêmes). */
  if(cellRangeSelection.length > 1){
    if(e.key === 'Delete' || e.key === 'Backspace'){
      e.preventDefault();
      cellRangeSelection.forEach(c => { c.innerHTML = '<br>'; });
      updateCount();
      return;
    }
    /* Toute frappe de caractère imprimable abandonne la sélection multi-
       cellules et repasse en édition normale, comme dans Word. */
    if(e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey){
      clearCellRangeSelection();
    }
  }
  if(e.key !== 'Tab') return;
  const cell = findClosestCellFromSelection();
  if(!cell) return; /* hors tableau : comportement Tab normal */
  e.preventDefault();
  if(cellRangeSelection.length > 1) clearCellRangeSelection();
  let target = nextCellInTable(cell, e.shiftKey);
  if(!target && !e.shiftKey){
    /* Tab depuis la toute dernière cellule du tableau : nouvelle ligne. */
    const row = cell.parentElement;
    insertTableRow('below');
    const newRow = row.nextElementSibling;
    target = newRow ? newRow.cells[0] : null;
  }
  if(target) focusCellSelectAll(target);
});

/* cmd() applique gras/italique/couleur/alignement à TOUTES les cellules
   d'une sélection multi-cellules active, plutôt qu'à la seule sélection
   texte native du navigateur (qui ne sait pas franchir les cellules). */
const _cmd = cmd;
cmd = function(command, value){
  if(cellRangeSelection.length > 1){
    editor.focus();
    const sel = window.getSelection();
    cellRangeSelection.forEach(cell => {
      const range = document.createRange();
      range.selectNodeContents(cell);
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand(command, false, value);
    });
    const lastCell = cellRangeSelection[cellRangeSelection.length - 1];
    const range = document.createRange();
    range.selectNodeContents(lastCell);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
    saveSelection();
    updateCount();
    updateToolbarState();
    return;
  }
  _cmd(command, value);
};

/* ---------- Volet Exercices (afficher / masquer) ---------- */
function toggleTaskPane(show){
  document.getElementById('taskPane').classList.toggle('hidden', !show);
  document.getElementById('paneReopen').classList.toggle('hidden', show);
  const chk = document.getElementById('chkTaskPane');
  if(chk) chk.checked = show;
}

/* ---------- Affichage : zoom et modes ---------- */
function fitPageWidth(){
  const area = document.querySelector('.editor-area');
  const available = area.clientWidth - 60;
  setZoom(Math.round(available / pageW * 100));
}
function toggleRuler(show){
  document.getElementById('ruler').style.display = show ? '' : 'none';
}
function setViewMode(mode, btn){
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  document.getElementById('viewMode').textContent =
    mode === 'lecture' ? 'Mode Lecture' : mode === 'web' ? 'Web' : "Disposition d'impression";
  if(mode === 'lecture'){ fitPageWidth(); toast('Mode Lecture'); }
  else if(mode === 'web'){ setZoom(100); toast('Affichage Web'); }
  else { setZoom(100); }
}

/* ---------- Raccourcis clavier Word ---------- */
document.addEventListener('keydown', e => {
  if(!(e.ctrlKey || e.metaKey)) {
    if(e.key === 'Escape'){ toggleBackstage(false); hideContextMenu(); hideMiniToolbar(); closeColorPalettes(); }
    return;
  }
  const key = e.key.toLowerCase();
  if(key === 's'){ e.preventDefault(); doSave(); }
  else if(key === 'h'){ e.preventDefault(); openModal('findModal'); document.getElementById('replaceText').focus(); }
  else if(key === 'e' && editor.contains(window.getSelection()?.anchorNode)){ e.preventDefault(); cmd('justifyCenter'); }
  else if(key === 'j' && editor.contains(window.getSelection()?.anchorNode)){ e.preventDefault(); cmd('justifyFull'); }
  /* Exposant/Indice : mêmes raccourcis que Word. Sur clavier US/FR, la touche
     « = » produit déjà « + » quand Maj est enfoncée — Ctrl+Maj+= (exposant)
     et Ctrl+= (indice) sont donc les deux seules combinaisons distinguables. */
  else if((e.key === '=' || e.key === '+') && e.shiftKey && editor.contains(window.getSelection()?.anchorNode)){ e.preventDefault(); cmd('superscript'); }
  else if(e.key === '=' && !e.shiftKey && editor.contains(window.getSelection()?.anchorNode)){ e.preventDefault(); cmd('subscript'); }
});

/* ---------- Molette + Ctrl = zoom (comme dans Word) ---------- */
document.querySelector('.editor-area').addEventListener('wheel', e => {
  if(!e.ctrlKey) return;
  e.preventDefault();
  setZoom(zoomVal + (e.deltaY < 0 ? 10 : -10));
}, { passive:false });

/* ---------- Grille d'insertion de tableau (Insertion > Tableau) ---------- */
const TG_ROWS = 8, TG_COLS = 10;
function buildTableGrid(){
  const grid = document.getElementById('tgGrid');
  if(!grid) return;
  let html = '';
  for(let r = 1; r <= TG_ROWS; r++){
    for(let c = 1; c <= TG_COLS; c++){
      html += `<div class="tg-cell" data-r="${r}" data-c="${c}" onmouseover="tgHover(${r},${c})" onclick="tgPick(${r},${c})"></div>`;
    }
  }
  grid.innerHTML = html;
}
function tgHover(r, c){
  document.querySelectorAll('#tgGrid .tg-cell').forEach(cell => {
    cell.classList.toggle('on', +cell.dataset.r <= r && +cell.dataset.c <= c);
  });
  const label = document.getElementById('tgLabel');
  if(label) label.textContent = `Tableau ${c}×${r}`;
}
function tgPick(r, c){
  closeColorPalettes();
  const label = document.getElementById('tgLabel');
  if(label) label.textContent = 'Insérer un tableau';
  let html = `<table class="${activeTableStyle}">`;
  for(let i = 0; i < r; i++){
    html += '<tr>';
    for(let j = 0; j < c; j++) html += i === 0 ? '<th><br></th>' : '<td><br></td>';
    html += '</tr>';
  }
  html += '</table><p><br></p>';
  insertHtmlAtSelection(html);
  toast(`Tableau ${c}×${r} inséré`);
}

/* ---------- Statistiques du document (clic sur « X mots ») ---------- */
function openStats(){
  const text = editor.innerText.replace(/\n+$/, '');
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const charsSpaces = text.replace(/\n/g, '').length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const paragraphs = [...editor.querySelectorAll('p,h1,h2,h3,li')].filter(el => el.textContent.trim() !== '').length;
  const lines = trimmed ? text.split('\n').filter(l => l.trim() !== '').length : 0;
  const rows = [
    ['Pages', getApproxPageCount()],
    ['Mots', words],
    ['Caractères (espaces non compris)', charsNoSpaces],
    ['Caractères (espaces compris)', charsSpaces],
    ['Paragraphes', paragraphs],
    ['Lignes', lines]
  ];
  document.getElementById('statsTable').innerHTML =
    rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
  openModal('statsModal');
}

/* ---------- En-tête / pied de page éditables (double-clic) ---------- */
const hfCustom = { docHeaderLeft:null, docHeaderRight:null, docFooterLeft:null, docFooterCenter:null };
function headerCustomized(){
  return [hfCustom.docHeaderLeft, hfCustom.docHeaderRight].some(v => v && v.trim().length >= 2);
}
function startHfEdit(band){
  endHfEdit();
  band.classList.add('hf-editing');
  band.querySelectorAll('span[id]').forEach(sp => {
    if(sp.id === 'docFooterRight') return; /* champ « Page X / Y » automatique */
    sp.contentEditable = 'true';
  });
  const first = band.querySelector('span[contenteditable="true"]');
  if(first){ first.focus(); document.execCommand('selectAll'); }
  toast('Modifiez le texte, puis cliquez dans le document pour terminer');
}
function endHfEdit(){
  document.querySelectorAll('.hf-editing').forEach(band => {
    band.classList.remove('hf-editing');
    band.querySelectorAll('span[contenteditable="true"]').forEach(sp => {
      sp.contentEditable = 'false';
      if(sp.id in hfCustom) hfCustom[sp.id] = sp.textContent.trim() || null;
    });
  });
  scheduleLiveVerify();
}
document.querySelectorAll('.page-header-band, .page-footer-band').forEach(band => {
  band.addEventListener('dblclick', e => { e.preventDefault(); startHfEdit(band); });
});
editor.addEventListener('mousedown', endHfEdit);
document.addEventListener('keydown', e => { if(e.key === 'Escape') endHfEdit(); });
/* Changer d'exercice réinitialise l'en-tête personnalisé. */
const _prepareExercise = prepareExercise;
prepareExercise = function(){
  endHfEdit();
  Object.keys(hfCustom).forEach(k => hfCustom[k] = null);
  _prepareExercise();
};

/* ---------- Poignées de redimensionnement d'image ---------- */
const imgSelBox = document.getElementById('imgSelBox');
let currentImg = null, imgDrag = null;
function zoomFactor(){ return (typeof zoomVal === 'number' ? zoomVal : 100) / 100; }
function positionImgBox(){
  if(!currentImg || !editor.contains(currentImg)){ hideImgBox(); return; }
  const r = currentImg.getBoundingClientRect();
  const shell = pageShell.getBoundingClientRect();
  const z = zoomFactor();
  imgSelBox.style.left = ((r.left - shell.left) / z) + 'px';
  imgSelBox.style.top = ((r.top - shell.top) / z) + 'px';
  imgSelBox.style.width = (r.width / z) + 'px';
  imgSelBox.style.height = (r.height / z) + 'px';
  imgSelBox.classList.remove('hidden');
}
function hideImgBox(){
  imgSelBox.classList.add('hidden');
  currentImg = null;
}
editor.addEventListener('click', e => {
  if(e.target.tagName === 'IMG'){
    currentImg = e.target;
    positionImgBox();
    /* sélectionner l'image pour que Suppr/Retour arrière fonctionne */
    const range = document.createRange();
    range.selectNode(currentImg);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    saveSelection();
  } else if(currentImg && !imgDrag){
    hideImgBox();
  }
});
imgSelBox.querySelectorAll('.img-handle').forEach(handle => {
  handle.addEventListener('mousedown', e => {
    if(!currentImg) return;
    e.preventDefault();
    e.stopPropagation();
    const r = currentImg.getBoundingClientRect();
    const z = zoomFactor();
    currentImg.style.maxWidth = '100%';
    imgDrag = {
      h: handle.dataset.h,
      startX: e.clientX,
      startY: e.clientY,
      startW: r.width / z,
      startH: r.height / z
    };
  });
});
document.addEventListener('mousemove', e => {
  if(!imgDrag || !currentImg) return;
  e.preventDefault();
  const z = zoomFactor();
  const dx = (e.clientX - imgDrag.startX) / z;
  const dy = (e.clientY - imgDrag.startY) / z;
  const h = imgDrag.h;
  const sx = h.includes('w') ? -1 : h.includes('e') ? 1 : 0;
  const sy = h.includes('n') ? -1 : h.includes('s') ? 1 : 0;
  if(sx && sy){
    /* coin : redimensionnement proportionnel, comme Word */
    currentImg.style.width = Math.max(30, imgDrag.startW + dx * sx) + 'px';
    currentImg.style.height = 'auto';
  } else if(sx){
    currentImg.style.width = Math.max(30, imgDrag.startW + dx * sx) + 'px';
  } else if(sy){
    currentImg.style.height = Math.max(30, imgDrag.startH + dy * sy) + 'px';
  }
  positionImgBox();
});
document.addEventListener('mouseup', () => {
  if(imgDrag){ imgDrag = null; updateCount(); }
});
editor.addEventListener('input', () => { if(currentImg) positionImgBox(); });
document.querySelector('.editor-area').addEventListener('scroll', () => { if(currentImg) positionImgBox(); });

/* ---------- Progression : étoiles mémorisées par exercice ---------- */
const STARS_KEY = 'miniword-stars';
function readStars(){
  try { return JSON.parse(localStorage.getItem(STARS_KEY)) || {}; } catch(e) { return {}; }
}
function recordStars(){
  const all = readStars();
  const key = `${currentLevel}-${currentEx}`;
  const s = computeStars();
  if(!all[key] || all[key] < s){
    all[key] = s;
    try { localStorage.setItem(STARS_KEY, JSON.stringify(all)); } catch(e) {}
  }
}
const _verify = verify;
verify = function(showFeedback){
  const wasCompleted = completed;
  _verify(showFeedback);
  if(completed && !wasCompleted) recordStars();
};

/* ---------- Écran d'accueil du backstage ---------- */
function findLatestSave(){
  let best = null;
  for(let i = 0; i < localStorage.length; i++){
    const key = localStorage.key(i);
    const m = key && key.match(/^miniword-doc-(\w+)-(\d+)$/);
    if(!m || !exercises[m[1]] || !exercises[m[1]][+m[2]]) continue;
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if(data && data.html && (!best || (data.date || '') > best.date)){
        best = { level: m[1], ex: +m[2], date: data.date || '', html: data.html, name: exercises[m[1]][+m[2]].name };
      }
    } catch(e) {}
  }
  return best;
}
function renderBackstageHome(){
  const stars = readStars();
  const last = findLatestSave();
  const lvlColors = { debutant:'#4caf50', intermediaire:'#ff9800', avance:'#e53935', expert:'#8e24aa' };
  let html = '<h2>Accueil</h2><div class="bs-actions">';
  const icoNew = '<svg class="svgi" viewBox="0 0 20 20"><path d="M5 2h7l4 4v12a.6.6 0 0 1-.6.6H5.6A.6.6 0 0 1 5 18V2.6A.6.6 0 0 1 5.6 2z"/><path d="M12 2v4h4"/></svg>';
  const icoResume = '<svg class="svgi" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.5"/><path d="M10 6v4l3 2"/></svg>';
  const icoExport = '<svg class="svgi" viewBox="0 0 20 20"><rect x="3.5" y="3" width="13" height="14" rx="1"/><path d="M10 6.5v6"/><path d="M7.3 10 10 12.7 12.7 10"/><line x1="6" y1="15" x2="14" y2="15"/></svg>';
  html += `<button class="bs-action-btn" onclick="bsAction('new')">${icoNew} Nouveau document</button>`;
  if(last) html += `<button class="bs-action-btn" onclick="bsResumeLast()">${icoResume} Reprendre « ${escapeHtml(last.name)} »</button>`;
  html += `<button class="bs-action-btn" onclick="bsAction('export')">${icoExport} Exporter + rapport</button>`;
  html += '</div>';
  ['debutant','intermediaire','avance','expert'].forEach(lvl => {
    html += `<div class="bs-section">${levelLabels[lvl]}</div><div class="bs-ex-grid">`;
    exercises[lvl].forEach((ex, i) => {
      const s = stars[`${lvl}-${i}`];
      html += `<button class="bs-ex-card" onclick="bsOpenExercise('${lvl}', ${i})">` +
        `<span class="bs-lvl-dot" style="background:${lvlColors[lvl]}"></span>` +
        `<span class="bs-ex-meta">Exercice ${i+1} · ${ex.consignes.length} consignes</span>` +
        `<div class="bs-ex-name">${escapeHtml(ex.name)}</div>` +
        `<div class="bs-ex-stars">${s ? '⭐'.repeat(s) + '☆'.repeat(3 - s) : '<span class="bs-ex-meta">À faire</span>'}</div>` +
        `</button>`;
    });
    html += '</div>';
  });
  document.getElementById('bsBody').innerHTML = html;
}
function bsOpenExercise(lvl, i){
  toggleBackstage(false);
  selectLevel(lvl);
  currentEx = i;
  prepareExercise();
  loadExercise();
}
function bsResumeLast(){
  const last = findLatestSave();
  if(!last) return;
  toggleBackstage(false);
  selectLevel(last.level);
  currentEx = last.ex;
  prepareExercise();
  _loadExercise(); /* chargement direct, sans la question du wrapper */
  editor.innerHTML = last.html;
  updateCount();
  updateDocumentChrome();
  toast('Travail restauré 💾');
}

/* ---------- Aperçu des polices dans les menus ---------- */
document.querySelectorAll('#fontNameSelect option, .mini-toolbar select option').forEach(o => {
  o.style.fontFamily = o.value;
});

/* ---------- Initialisation ---------- */
buildTableGrid();
syncStyleGallery();
updateDocumentChrome();
toggleBackstage(true); /* écran d'accueil au démarrage, comme Word */
