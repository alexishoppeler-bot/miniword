const editor = document.getElementById('editor');
let savedRange = null, currentLevel = 'debutant', currentEx = 0;
let timerInt = null, seconds = 0, completed = false;
let hintsUsed = new Set(), verifyCount = 0, modelViewed = false, lastStates = [];
let zoomVal = 100, painter = null, exerciseLoaded = false;
const CM = 37.795;
let orientationLabel = 'Portrait', marginLabel = 'Marges normales';
const pageShell = document.getElementById('pageShell');
const pageOverlays = document.getElementById('pageOverlays');
const tableResizeHandle = document.getElementById('tableResizeHandle');
const tableRowResizeHandle = document.getElementById('tableRowResizeHandle');
const studentNameInput = document.getElementById('studentName');
const tableStyleSelectContext = document.getElementById('tableStyleSelectContext');
const tableToolsTab = document.getElementById('tableToolsTab');
const tableContextInfo = document.getElementById('tableContextInfo');
const fontNameSelect = document.getElementById('fontNameSelect');
const fontSizeSelect = document.getElementById('fontSizeSelect');
const styleSelect = document.getElementById('styleSelect');
const textColorPreview = document.getElementById('textColorPreview');
const highlightColorPreview = document.getElementById('highlightColorPreview');
const textRecentGrid = document.getElementById('textRecentGrid');
const highlightRecentGrid = document.getElementById('highlightRecentGrid');
const headerBandHeight = 42;
const footerBandHeight = 42;
let currentPageNumber = 1;
let activeTableStyle = 'table-style-grid-blue';
const tableStyleClasses = ['table-style-grid-blue', 'table-style-list-light', 'table-style-accent-dark', 'table-style-minimal'];
const toolbarButtons = {
  bold: document.getElementById('btnBold'),
  italic: document.getElementById('btnItalic'),
  underline: document.getElementById('btnUnderline'),
  strikeThrough: document.getElementById('btnStrike'),
  superscript: document.getElementById('btnSuperscript'),
  subscript: document.getElementById('btnSubscript'),
  insertUnorderedList: document.getElementById('btnBulletList'),
  insertOrderedList: document.getElementById('btnNumberList'),
  justifyLeft: document.getElementById('btnAlignLeft'),
  justifyCenter: document.getElementById('btnAlignCenter'),
  justifyRight: document.getElementById('btnAlignRight'),
  justifyFull: document.getElementById('btnAlignJustify')
};
/* Tailles Word en points ; px = pt × 4/3 (96 dpi) */
const fontSizeMap = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36, 48, 72]
  .map(pt => ({ value: String(pt), px: pt * 4 / 3 }));
let recentTextColors = ['#000000', '#4472c4', '#c00000'];
let recentHighlightColors = ['#ffff00', '#00ff00', '#00ffff'];
const DEFAULT_TEXT_COLOR = '#000000';
const DEFAULT_HIGHLIGHT_COLOR = '#ffff00';
let activeTabName = 'accueil';
let resizeState = null;

function cmd(command, value=null){
  /* La sélection doit être réappliquée AVANT le focus() : sinon, si l'éditeur
     avait perdu le focus (ex. clic sur un bouton du ruban), focus() replace
     le curseur au début du document et déclenche le listener « focusin »,
     qui écrase savedRange avant que restoreSelection() ait pu s'en servir. */
  restoreSelection();
  editor.focus();
  document.execCommand(command,false,value);
  saveSelection();
  updateCount();
  updateToolbarState();
}
function saveSelection(){
  const sel = window.getSelection();
  if(!sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  if(editor.contains(range.commonAncestorContainer)) savedRange = range.cloneRange();
}
function restoreSelection(){
  if(!savedRange) return false;
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(savedRange);
  return true;
}
function insertHtmlAtSelection(html){
  restoreSelection();
  editor.focus();
  document.execCommand('insertHTML', false, html);
  saveSelection();
  updateCount();
  updateToolbarState();
}
function updateSelectionInfo(){
  const info = document.getElementById('selectionInfo');
  const sel = window.getSelection();
  if(!sel || !sel.rangeCount || sel.isCollapsed){
    info.textContent = 'Aucune sélection';
    return;
  }
  const text = sel.toString().replace(/\s+/g,' ').trim();
  const chars = text.length;
  const words = text ? text.split(/\s+/).length : 0;
  info.textContent = `${chars} caractère${chars>1?'s':''} sélectionné${chars>1?'s':''} · ${words} mot${words>1?'s':''}`;
}
function getCursorMetrics(){
  const sel = window.getSelection();
  if(!sel || !sel.rangeCount) return { line: 1, col: 1 };
  const range = sel.getRangeAt(0).cloneRange();
  range.selectNodeContents(editor);
  range.setEnd(sel.anchorNode, sel.anchorOffset);
  const text = range.toString().replace(/\r/g,'');
  const lines = text.split('\n');
  return {
    line: Math.max(1, lines.length),
    col: (lines[lines.length - 1] || '').length + 1
  };
}
function updateCursorInfo(){
  const { line, col } = getCursorMetrics();
  document.getElementById('cursorInfo').textContent = `Ligne ${line}, Col ${col}`;
}
function getSelectionElement(){
  const sel = window.getSelection();
  if(!sel || !sel.rangeCount) return null;
  let node = sel.anchorNode;
  if(!node) return null;
  return node.nodeType === 3 ? node.parentElement : node;
}
function getCurrentBlockElement(){
  let el = getSelectionElement();
  while(el && el !== editor){
    if(/^(P|H1|H2|H3|DIV|LI)$/.test(el.tagName)) return el;
    el = el.parentElement;
  }
  return editor;
}
function setToolbarButtonState(button, active){
  if(!button) return;
  button.classList.toggle('active-tool', !!active);
  button.setAttribute('aria-pressed', active ? 'true' : 'false');
}
function mapFontFamilyToOption(fontFamily){
  const family = (fontFamily || '').split(',')[0].replace(/["']/g,'').trim().toLowerCase();
  const option = [...fontNameSelect.options].find(opt => opt.value.toLowerCase() === family);
  return option ? option.value : 'Aptos';
}
function mapFontSizeToOption(fontSizePx){
  const px = parseFloat(fontSizePx);
  if(Number.isNaN(px)) return '11';
  let best = fontSizeMap[0];
  for(const item of fontSizeMap){
    if(Math.abs(item.px - px) < Math.abs(best.px - px)) best = item;
  }
  return best.value;
}
function mapBlockToStyleOption(block){
  if(!block || block === editor) return '';
  const tag = block.tagName?.toLowerCase();
  if(['h1','h2','h3','p'].includes(tag)) return tag;
  return '';
}
function closeColorPalettes(){
  document.querySelectorAll('.color-palette.open').forEach(el => el.classList.remove('open'));
}
function updateActiveSwatches(type, color){
  const paletteId = type === 'text' ? 'textPalette' : 'highlightPalette';
  const normalized = color === 'transparent' ? 'transparent' : color === 'automatic' ? 'automatic' : (color || '').toLowerCase();
  document.querySelectorAll(`#${paletteId} .swatch`).forEach(btn => {
    btn.classList.toggle('active-swatch', (btn.dataset.color || '').toLowerCase() === normalized);
  });
  document.querySelectorAll(`#${paletteId} .palette-action[data-color]`).forEach(btn => {
    btn.classList.toggle('active-tool', (btn.dataset.color || '').toLowerCase() === normalized);
  });
}
function renderRecentColors(){
  textRecentGrid.innerHTML = recentTextColors.map(color =>
    `<button class="swatch" data-color="${color}" style="background:${color}" onclick="applyTextColor('${color}')"></button>`
  ).join('');
  highlightRecentGrid.innerHTML = recentHighlightColors.map(color =>
    `<button class="swatch${color === 'transparent' ? ' swatch-none' : ''}" data-color="${color}" style="${color === 'transparent' ? '' : `background:${color}`}" onclick="applyHighlightColor('${color}')">${color === 'transparent' ? '∅' : ''}</button>`
  ).join('');
}
function pushRecentColor(list, color){
  if(!color) return list;
  const normalized = color.toLowerCase();
  const next = [normalized, ...list.filter(item => item.toLowerCase() !== normalized)];
  return next.slice(0, 4);
}
function toggleColorPalette(id, button){
  const palette = document.getElementById(id);
  const isOpen = palette.classList.contains('open');
  closeColorPalettes();
  if(!isOpen) palette.classList.add('open');
  editor.focus();
  saveSelection();
  if(button) button.blur();
}
function openCustomColorPicker(inputId){
  document.getElementById(inputId).click();
}
function applyTextColor(color){
  closeColorPalettes();
  if(color === 'automatic') color = DEFAULT_TEXT_COLOR;
  recentTextColors = pushRecentColor(recentTextColors, color);
  renderRecentColors();
  cmd('foreColor', color);
  updateActiveSwatches('text', color);
}
function applyHighlightColor(color){
  closeColorPalettes();
  recentHighlightColors = pushRecentColor(recentHighlightColors, color);
  renderRecentColors();
  if(color === 'transparent'){
    cmd('hiliteColor', '#ffffff');
    highlightColorPreview.style.background = 'transparent';
    highlightColorPreview.style.boxShadow = 'inset 0 0 0 1px rgba(122,134,153,.45)';
    updateActiveSwatches('highlight', 'transparent');
    return;
  }
  highlightColorPreview.style.boxShadow = 'none';
  cmd('hiliteColor', color);
}
function rgbToHex(color){
  if(!color) return null;
  if(color === 'transparent' || color === 'rgba(0, 0, 0, 0)') return null;
  if(color.startsWith('#')) return color.toLowerCase();
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if(!match) return null;
  return '#' + [match[1], match[2], match[3]]
    .map(n => Number(n).toString(16).padStart(2, '0'))
    .join('');
}
function updateToolbarState(){
  const anchorNode = window.getSelection()?.anchorNode;
  const insideEditor = !!anchorNode && editor.contains(anchorNode);
  if(!insideEditor){
    Object.values(toolbarButtons).forEach(btn => setToolbarButtonState(btn, false));
    fontNameSelect.value = 'Aptos';
    fontSizeSelect.value = '11';
    styleSelect.value = '';
    textColorPreview.style.background = DEFAULT_TEXT_COLOR;
    highlightColorPreview.style.background = DEFAULT_HIGHLIGHT_COLOR;
    highlightColorPreview.style.boxShadow = 'none';
    updateActiveSwatches('text', DEFAULT_TEXT_COLOR);
    updateActiveSwatches('highlight', DEFAULT_HIGHLIGHT_COLOR);
    if(painter) document.getElementById('painterBtn').classList.add('active-tool');
    return;
  }
  const block = getCurrentBlockElement();
  const selEl = getSelectionElement();
  const blockStyle = getComputedStyle(block || editor);
  const inlineStyle = selEl ? getComputedStyle(selEl) : blockStyle;
  const listParent = selEl?.closest('ul,ol');
  const textAlign = blockStyle.textAlign || 'left';
  const stateMap = {
    bold: document.queryCommandState('bold') || parseInt(inlineStyle.fontWeight) >= 600,
    italic: document.queryCommandState('italic') || inlineStyle.fontStyle === 'italic',
    underline: document.queryCommandState('underline') || inlineStyle.textDecorationLine.includes('underline'),
    strikeThrough: document.queryCommandState('strikeThrough') || inlineStyle.textDecorationLine.includes('line-through'),
    superscript: document.queryCommandState('superscript') || inlineStyle.verticalAlign === 'super',
    subscript: document.queryCommandState('subscript') || inlineStyle.verticalAlign === 'sub',
    insertUnorderedList: !!listParent && listParent.tagName === 'UL',
    insertOrderedList: !!listParent && listParent.tagName === 'OL',
    justifyLeft: textAlign === 'left' || textAlign === 'start',
    justifyCenter: textAlign === 'center',
    justifyRight: textAlign === 'right' || textAlign === 'end',
    justifyFull: textAlign === 'justify'
  };
  Object.entries(toolbarButtons).forEach(([key, button]) => setToolbarButtonState(button, stateMap[key]));
  fontNameSelect.value = mapFontFamilyToOption(inlineStyle.fontFamily);
  fontSizeSelect.value = mapFontSizeToOption(inlineStyle.fontSize);
  styleSelect.value = mapBlockToStyleOption(block);
  const textHex = rgbToHex(inlineStyle.color) || DEFAULT_TEXT_COLOR;
  textColorPreview.style.background = textHex;
  const highlightHex = rgbToHex(inlineStyle.backgroundColor);
  highlightColorPreview.style.background = highlightHex || 'transparent';
  highlightColorPreview.style.boxShadow = highlightHex ? 'none' : 'inset 0 0 0 1px rgba(122,134,153,.45)';
  updateActiveSwatches('text', textHex);
  updateActiveSwatches('highlight', highlightHex || 'transparent');
  if(painter) document.getElementById('painterBtn').classList.add('active-tool');
}
function findClosestTableFromSelection(){
  const sel = window.getSelection();
  if(!sel || !sel.rangeCount) return null;
  let node = sel.anchorNode;
  if(!node) return null;
  if(node.nodeType === 3) node = node.parentElement;
  return node?.closest('table') || null;
}
function findClosestCellFromSelection(){
  const sel = window.getSelection();
  if(!sel || !sel.rangeCount) return null;
  let node = sel.anchorNode;
  if(!node) return null;
  if(node.nodeType === 3) node = node.parentElement;
  return node?.closest('td,th') || null;
}
function clearSelectedTableCell(){
  editor.querySelectorAll('.cell-selected').forEach(cell => cell.classList.remove('cell-selected'));
}
function clearResizeTargets(){
  editor.querySelectorAll('.column-resize-target').forEach(cell => cell.classList.remove('column-resize-target'));
  editor.querySelectorAll('.row-resize-target').forEach(cell => cell.classList.remove('row-resize-target'));
}
function hideTableResizeHandle(){
  tableResizeHandle.classList.add('hidden');
  tableRowResizeHandle.classList.add('hidden');
  clearResizeTargets();
}
function getColumnLabel(index){
  let label = '';
  let n = index + 1;
  while(n > 0){
    const rem = (n - 1) % 26;
    label = String.fromCharCode(65 + rem) + label;
    n = Math.floor((n - 1) / 26);
  }
  return label;
}
function updateTableContextInfo(){
  const table = findClosestTableFromSelection();
  const cell = findClosestCellFromSelection();
  clearSelectedTableCell();
  if(!table || !cell){
    tableContextInfo.textContent = 'Tableau 0×0 · Cellule —';
    return;
  }
  cell.classList.add('cell-selected');
  const rowIndex = cell.parentElement.rowIndex + 1;
  const colIndex = getCellVisualIndex(cell);
  const cellLabel = `${getColumnLabel(colIndex)}${rowIndex}`;
  const rowCount = table.rows.length;
  const colCount = Math.max(...[...table.rows].map(row =>
    [...row.cells].reduce((sum, current) => sum + Number(current.colSpan || 1), 0)
  ));
  tableContextInfo.textContent = `Tableau ${rowCount}×${colCount} · Cellule ${cellLabel}`;
}
function updateTableResizeCandidate(event){
  if(resizeState) return;
  const cell = event.target.closest('td,th');
  if(!cell || !editor.contains(cell)){
    hideTableResizeHandle();
    return;
  }
  const rect = cell.getBoundingClientRect();
  const nearRightEdge = Math.abs(event.clientX - rect.right) <= 6;
  const nearBottomEdge = Math.abs(event.clientY - rect.bottom) <= 6;
  if(!nearRightEdge && !nearBottomEdge){
    hideTableResizeHandle();
    return;
  }
  const shellRect = pageShell.getBoundingClientRect();
  clearResizeTargets();
  if(nearRightEdge){
    cell.classList.add('column-resize-target');
    tableResizeHandle.style.left = `${rect.right - shellRect.left - 2}px`;
    tableResizeHandle.style.top = `${rect.top - shellRect.top}px`;
    tableResizeHandle.style.height = `${rect.height}px`;
    tableResizeHandle.classList.remove('hidden');
    tableRowResizeHandle.classList.add('hidden');
    return;
  }
  cell.classList.add('row-resize-target');
  tableRowResizeHandle.style.left = `${rect.left - shellRect.left}px`;
  tableRowResizeHandle.style.top = `${rect.bottom - shellRect.top - 2}px`;
  tableRowResizeHandle.style.width = `${rect.width}px`;
  tableRowResizeHandle.classList.remove('hidden');
  tableResizeHandle.classList.add('hidden');
}
function startTableResize(event){
  const cell = event.target.closest('td,th');
  if(!cell || (!cell.classList.contains('column-resize-target') && !cell.classList.contains('row-resize-target'))) return;
  event.preventDefault();
  if(cell.classList.contains('column-resize-target')){
    const table = cell.closest('table');
    const visualIndex = getCellVisualIndex(cell);
    const targetCell = findCellAtVisualIndex(table.rows[0], visualIndex);
    const baseWidth = parseFloat(targetCell?.style.width) || targetCell?.getBoundingClientRect().width || cell.getBoundingClientRect().width;
    resizeState = {
      type: 'column',
      table,
      visualIndex,
      startX: event.clientX,
      startWidth: baseWidth
    };
    return;
  }
  const row = cell.parentElement;
  const baseHeight = parseFloat(row.style.height) || row.getBoundingClientRect().height;
  resizeState = {
    type: 'row',
    row,
    startY: event.clientY,
    startHeight: baseHeight
  };
}
function applyWidthToVisualColumn(table, visualIndex, width){
  [...table.rows].forEach(row => {
    const current = findCellAtVisualIndex(row, visualIndex);
    if(current) current.style.width = `${width}px`;
  });
}
function applyHeightToRow(row, height){
  row.style.height = `${height}px`;
}
function handleTableResizeMove(event){
  if(!resizeState) return;
  event.preventDefault();
  const shellRect = pageShell.getBoundingClientRect();
  if(resizeState.type === 'column'){
    const nextWidth = Math.max(48, resizeState.startWidth + (event.clientX - resizeState.startX));
    applyWidthToVisualColumn(resizeState.table, resizeState.visualIndex, nextWidth);
    tableResizeHandle.style.left = `${event.clientX - shellRect.left - 2}px`;
  } else {
    const nextHeight = Math.max(28, resizeState.startHeight + (event.clientY - resizeState.startY));
    applyHeightToRow(resizeState.row, nextHeight);
    tableRowResizeHandle.style.top = `${event.clientY - shellRect.top - 2}px`;
  }
  updateCount();
}
function stopTableResize(){
  if(!resizeState) return;
  resizeState = null;
  hideTableResizeHandle();
}
function syncTableToolsVisibility(){
  const inTable = !!findClosestTableFromSelection();
  tableToolsTab.classList.toggle('hidden', !inTable);
  if(!inTable && activeTabName === 'tabletools'){
    showTab('accueil', document.querySelector('.tab[onclick*="accueil"]'));
  }
}
function syncTableStyleSelect(){
  const table = findClosestTableFromSelection();
  if(!table || !editor.contains(table)) return;
  const found = tableStyleClasses.find(cls => table.classList.contains(cls));
  if(found){
    if(tableStyleSelectContext) tableStyleSelectContext.value = found;
  }
}
function applyTableClass(table, styleName){
  table.classList.remove(...tableStyleClasses);
  table.classList.add(styleName);
}
function applyTableStyle(styleName){
  activeTableStyle = styleName || activeTableStyle;
  if(tableStyleSelectContext) tableStyleSelectContext.value = activeTableStyle;
  const table = findClosestTableFromSelection();
  if(table && editor.contains(table)){
    applyTableClass(table, activeTableStyle);
    toast('Style du tableau mis à jour');
    updateCount();
    return;
  }
  toast('Style prêt pour le prochain tableau');
}
function insertTableRow(position){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans un tableau');
  const row = cell.parentElement;
  const newRow = row.cloneNode(true);
  newRow.querySelectorAll('td,th').forEach(el => el.innerHTML = '<br>');
  if(position === 'above') row.before(newRow);
  else row.after(newRow);
  updateCount();
}
function deleteTableRow(){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans un tableau');
  const row = cell.parentElement;
  const table = row.closest('table');
  if(table.rows.length <= 1) return toast('Le tableau doit garder au moins une ligne');
  row.remove();
  updateCount();
}
function insertTableColumn(position){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans un tableau');
  const index = cell.cellIndex;
  const table = cell.closest('table');
  [...table.rows].forEach((row, rowIndex) => {
    const newCell = document.createElement(rowIndex === 0 ? 'th' : 'td');
    newCell.innerHTML = '<br>';
    if(position === 'left') row.insertBefore(newCell, row.cells[index]);
    else row.insertBefore(newCell, row.cells[index + 1] || null);
  });
  updateCount();
}
function deleteTableColumn(){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans un tableau');
  const index = cell.cellIndex;
  const table = cell.closest('table');
  if(table.rows[0].cells.length <= 1) return toast('Le tableau doit garder au moins une colonne');
  [...table.rows].forEach(row => row.cells[index]?.remove());
  updateCount();
}
function getCellVisualIndex(cell){
  let index = 0;
  let prev = cell.previousElementSibling;
  while(prev){
    if(/^(TD|TH)$/.test(prev.tagName)) index += Number(prev.colSpan || 1);
    prev = prev.previousElementSibling;
  }
  return index;
}
function findCellAtVisualIndex(row, visualIndex){
  let index = 0;
  for(const candidate of row.cells){
    const span = Number(candidate.colSpan || 1);
    if(index === visualIndex) return candidate;
    if(index < visualIndex && visualIndex < index + span) return candidate;
    index += span;
  }
  return null;
}
function mergeCellRight(){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans un tableau');
  const nextCell = cell.nextElementSibling;
  if(!nextCell || !/^(TD|TH)$/.test(nextCell.tagName)) return toast('Aucune cellule à droite à fusionner');
  const ownSpan = Number(cell.colSpan || 1);
  const nextSpan = Number(nextCell.colSpan || 1);
  const leftHtml = cell.innerHTML.trim();
  const rightHtml = nextCell.innerHTML.trim();
  if(rightHtml && rightHtml !== '<br>'){
    cell.innerHTML = leftHtml && leftHtml !== '<br>' ? `${cell.innerHTML} ${rightHtml}` : rightHtml;
  }
  cell.colSpan = ownSpan + nextSpan;
  nextCell.remove();
  updateCount();
  toast('Cellules fusionnées');
}
function mergeCellDown(){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans un tableau');
  const row = cell.parentElement;
  const nextRow = row.nextElementSibling;
  if(!nextRow || nextRow.tagName !== 'TR') return toast('Aucune cellule en dessous à fusionner');
  const visualIndex = getCellVisualIndex(cell);
  const belowCell = findCellAtVisualIndex(nextRow, visualIndex);
  if(!belowCell) return toast('Aucune cellule compatible en dessous');
  const ownSpan = Number(cell.rowSpan || 1);
  const belowSpan = Number(belowCell.rowSpan || 1);
  const topHtml = cell.innerHTML.trim();
  const bottomHtml = belowCell.innerHTML.trim();
  if(bottomHtml && bottomHtml !== '<br>'){
    cell.innerHTML = topHtml && topHtml !== '<br>' ? `${cell.innerHTML}<br>${bottomHtml}` : bottomHtml;
  }
  cell.rowSpan = ownSpan + belowSpan;
  belowCell.remove();
  updateCount();
  toast('Cellules fusionnées verticalement');
}
function splitTableCell(){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans une cellule');
  const colSpan = Number(cell.colSpan || 1);
  if(colSpan > 1){
    cell.colSpan = colSpan - 1;
    const newCell = document.createElement(cell.tagName.toLowerCase());
    newCell.innerHTML = '<br>';
    cell.after(newCell);
    updateCount();
    return toast('Cellule scindée');
  }
  const rowSpan = Number(cell.rowSpan || 1);
  if(rowSpan > 1){
    const row = cell.parentElement;
    const nextRow = row.nextElementSibling;
    if(!nextRow || nextRow.tagName !== 'TR') return toast('Impossible de scinder cette cellule');
    cell.rowSpan = rowSpan - 1;
    const visualIndex = getCellVisualIndex(cell);
    const newCell = document.createElement(cell.tagName.toLowerCase());
    newCell.innerHTML = '<br>';
    const target = findCellAtVisualIndex(nextRow, visualIndex);
    if(target) nextRow.insertBefore(newCell, target);
    else nextRow.appendChild(newCell);
    updateCount();
    return toast('Cellule scindée');
  }
  toast('Cette cellule ne peut pas être scindée');
}
function setCellVerticalAlign(value){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans une cellule');
  cell.style.verticalAlign = value;
  updateCount();
  toast(`Alignement vertical : ${value}`);
}
function setCellTextAlign(value){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans une cellule');
  cell.style.textAlign = value;
  updateCount();
  toast(`Alignement horizontal : ${value}`);
}
function setCellBackground(color){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans une cellule');
  cell.style.backgroundColor = color;
  updateCount();
  toast('Fond de cellule appliqué');
}
function clearCellBackground(){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans une cellule');
  cell.style.backgroundColor = '';
  updateCount();
  toast('Fond de cellule retiré');
}
function setCellBorder(mode){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans une cellule');
  if(mode === 'all'){
    cell.style.border = '1px solid #7f8ea3';
    updateCount();
    return toast('Toutes les bordures appliquées');
  }
  if(mode === 'outer'){
    cell.style.borderTop = '1px solid #7f8ea3';
    cell.style.borderRight = '1px solid #7f8ea3';
    cell.style.borderBottom = '1px solid #7f8ea3';
    cell.style.borderLeft = '1px solid #7f8ea3';
    updateCount();
    return toast('Bordure extérieure appliquée');
  }
  cell.style.border = 'none';
  updateCount();
  toast('Bordure retirée');
}
function resizeCurrentColumn(delta){
  const cell = findClosestCellFromSelection();
  if(!cell) return toast('Placez le curseur dans une cellule');
  const table = cell.closest('table');
  const visualIndex = getCellVisualIndex(cell);
  const targetCell = findCellAtVisualIndex(table.rows[0], visualIndex);
  if(!targetCell) return toast('Colonne introuvable');
  const currentWidth = parseFloat(targetCell.style.width) || targetCell.getBoundingClientRect().width || 120;
  const nextWidth = Math.max(48, currentWidth + delta);
  [...table.rows].forEach(row => {
    const current = findCellAtVisualIndex(row, visualIndex);
    if(current) current.style.width = `${nextWidth}px`;
  });
  updateCount();
  toast(`Largeur de colonne : ${Math.round(nextWidth)} px`);
}
function distributeTableColumns(){
  const table = findClosestTableFromSelection();
  if(!table) return toast('Placez le curseur dans un tableau');
  const colCount = Math.max(...[...table.rows].map(row =>
    [...row.cells].reduce((sum, current) => sum + Number(current.colSpan || 1), 0)
  ));
  if(colCount < 1) return toast('Tableau vide');
  const tableWidth = table.getBoundingClientRect().width || 600;
  const baseWidth = Math.max(48, Math.floor(tableWidth / colCount));
  for(let visualIndex = 0; visualIndex < colCount; visualIndex++){
    [...table.rows].forEach(row => {
      const current = findCellAtVisualIndex(row, visualIndex);
      if(current) current.style.width = `${baseWidth}px`;
    });
  }
  updateCount();
  toast('Colonnes uniformisées');
}
function getApproxPageCount(){
  return Math.max(1, Math.ceil(pageShell.scrollHeight / pageH));
}
function renderPageGuides(){
  const count = getApproxPageCount();
  if(count <= 1){
    pageOverlays.innerHTML = '';
    return;
  }
  let html = '';
  for(let page = 2; page <= count; page++){
    const top = (page - 1) * pageH;
    const current = page === currentPageNumber ? ' current' : '';
    html += `<div class="page-guide${current}" style="top:${top}px"><span class="page-guide-label">Page ${page}</span></div>`;
  }
  pageOverlays.innerHTML = html;
}
function getCurrentPageFromSelection(){
  const sel = window.getSelection();
  if(!sel || !sel.rangeCount) return 1;
  let node = sel.anchorNode;
  if(!node) return 1;
  if(node.nodeType === 3) node = node.parentElement;
  if(!node || !editor.contains(node)) return 1;
  const nodeRect = node.getBoundingClientRect();
  const shellRect = pageShell.getBoundingClientRect();
  const top = Math.max(0, nodeRect.top - shellRect.top + pageShell.scrollTop);
  return Math.max(1, Math.min(getApproxPageCount(), Math.floor(top / pageH) + 1));
}
function updatePageMeta(){
  document.documentElement.style.setProperty('--page-width', pageW+'px');
  document.documentElement.style.setProperty('--page-height', pageH+'px');
  document.getElementById('pageFormatLabel').textContent = `A4 · ${orientationLabel}`;
  document.getElementById('pageMarginLabel').textContent = marginLabel;
  document.getElementById('docMode').textContent = `${orientationLabel} · ${marginLabel}`;
}
function updateDocumentChrome(){
  const student = studentNameInput.value.trim() || '—';
  const title = exerciseLoaded ? curEx().name : 'Document vierge';
  const approxPages = getApproxPageCount();
  document.getElementById('docHeaderLeft').textContent = title;
  document.getElementById('docHeaderRight').textContent = `Élève : ${student}`;
  document.getElementById('docFooterLeft').textContent = `Mini-Word · ${currentLevel}`;
  document.getElementById('docFooterCenter').textContent = `${orientationLabel} · ${marginLabel}`;
  document.getElementById('docFooterRight').textContent = `Page ${currentPageNumber} / ${approxPages}`;
  renderPageGuides();
}

/* ===== RUBAN ===== */
function showTab(name, btn){
  activeTabName = name;
  document.querySelectorAll('.tabpane').forEach(p=>p.classList.add('hidden'));
  document.getElementById('tab-'+name).classList.remove('hidden');
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
}
function applyStyle(sel){ if(!sel.value) return; cmd('formatBlock', sel.value); sel.value=''; }
function setLineHeight(select){
  const v = select.value;
  if(!v) return;
  restoreSelection();
  editor.focus();
  const sel = window.getSelection(); if(!sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  const blocks = new Set();
  const walker = document.createTreeWalker(editor, NodeFilter.SHOW_ELEMENT);
  let node;
  while(node = walker.nextNode()){
    if(/^(P|H1|H2|H3|DIV|LI)$/.test(node.tagName) && range.intersectsNode(node)) blocks.add(node);
  }
  if(blocks.size === 0){
    let b = sel.anchorNode; if(b && b.nodeType===3) b = b.parentElement;
    while(b && b!==editor && !/^(P|H1|H2|H3|DIV|LI)$/.test(b.tagName)) b = b.parentElement;
    if(b && b!==editor) blocks.add(b);
  }
  blocks.forEach(b => b.style.lineHeight = v);
  saveSelection();
  select.value = '';
  editor.focus();
  updateToolbarState();
}
function copyFormat(){
  const sel = window.getSelection();
  if(!sel.rangeCount || sel.isCollapsed){ toast('Sélectionnez d\'abord le texte dont vous voulez copier la mise en forme'); return; }
  let el = sel.anchorNode; if(el.nodeType===3) el = el.parentElement;
  const s = getComputedStyle(el);
  painter = {
    bold: parseInt(s.fontWeight)>=600, italic: s.fontStyle==='italic',
    underline: s.textDecorationLine.includes('underline'),
    color: s.color, font: s.fontFamily.split(',')[0].replace(/["']/g,'')
  };
  document.getElementById('painterBtn').classList.add('active-tool');
  toast('🖌 Sélectionnez maintenant le texte à mettre en forme');
}
editor.addEventListener('keyup', saveSelection);
editor.addEventListener('keyup', updateSelectionInfo);
editor.addEventListener('mousemove', updateTableResizeCandidate);
editor.addEventListener('mouseleave', () => { if(!resizeState) hideTableResizeHandle(); });
editor.addEventListener('mousedown', startTableResize);
editor.addEventListener('keyup', ()=>{
  updateCursorInfo();
  currentPageNumber = getCurrentPageFromSelection();
  updateDocumentChrome();
  updateToolbarState();
});
editor.addEventListener('mouseup', ()=>{
  saveSelection();
  updateSelectionInfo();
  updateCursorInfo();
  currentPageNumber = getCurrentPageFromSelection();
  updateDocumentChrome();
  syncTableToolsVisibility();
  updateTableContextInfo();
  syncTableStyleSelect();
  updateToolbarState();
  if(!painter) return;
  const sel = window.getSelection();
  if(sel.isCollapsed) return;
  document.execCommand('foreColor', false, painter.color);
  document.execCommand('fontName', false, painter.font);
  editor.querySelectorAll(`font[face="${painter.font}"]`).forEach(f => {
    f.removeAttribute('face');
    f.style.fontFamily = painter.font;
  });
  if(painter.bold !== document.queryCommandState('bold')) document.execCommand('bold');
  if(painter.italic !== document.queryCommandState('italic')) document.execCommand('italic');
  if(painter.underline !== document.queryCommandState('underline')) document.execCommand('underline');
  painter = null;
  document.getElementById('painterBtn').classList.remove('active-tool');
  updateCount();
  updateToolbarState();
});
editor.addEventListener('focusin', ()=>{
  saveSelection();
  updateToolbarState();
});
studentNameInput.addEventListener('input', updateDocumentChrome);
document.addEventListener('selectionchange', ()=>{
  if(document.activeElement === editor || editor.contains(document.activeElement) || editor.contains(window.getSelection()?.anchorNode)){
    updateSelectionInfo();
    updateCursorInfo();
    currentPageNumber = getCurrentPageFromSelection();
    updateDocumentChrome();
    syncTableToolsVisibility();
    updateTableContextInfo();
    syncTableStyleSelect();
    updateToolbarState();
  }
});
document.addEventListener('mousemove', handleTableResizeMove);
document.addEventListener('mouseup', stopTableResize);
document.addEventListener('mousedown', e => {
  if(!e.target.closest('.color-menu')) closeColorPalettes();
});
function insertImage(input){
  const file = input.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    insertHtmlAtSelection(`<img src="${e.target.result}" style="max-width:60%"><p><br></p>`);
  };
  reader.readAsDataURL(file);
  input.value = '';
}
function insertHorizontalRuleAtSelection(){
  saveSelection();
  insertHtmlAtSelection('<hr><p><br></p>');
}
function replaceAll(){
  const find = document.getElementById('findText').value;
  const rep = document.getElementById('replaceText').value;
  if(!find){ toast('Entrez un texte à rechercher'); return; }
  let count = 0;
  const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
  const nodes = []; let n; while(n = walker.nextNode()) nodes.push(n);
  nodes.forEach(node => {
    if(node.textContent.includes(find)){
      count += node.textContent.split(find).length - 1;
      node.textContent = node.textContent.split(find).join(rep);
    }
  });
  toast(count ? `${count} remplacement(s) effectué(s)` : 'Texte introuvable');
  updateCount();
}
document.addEventListener('keydown', e => {
  if((e.ctrlKey||e.metaKey) && e.key==='f'){ e.preventDefault(); openModal('findModal'); document.getElementById('findText').focus(); }
});

/* ===== PAGE / REGLE / ZOOM ===== */
let pageW = 794, pageH = 1123, margins = [60,70];
function applyPage(){
  pageShell.style.width = pageW+'px';
  pageShell.style.minHeight = pageH+'px';
  editor.style.width = '100%';
  editor.style.minHeight = Math.max(320, pageH - headerBandHeight - footerBandHeight)+'px';
  editor.style.padding = margins[0]+'px '+margins[1]+'px';
  buildRuler();
  updatePageMeta();
  updateDocumentChrome();
}
function setOrientation(o){
  if(o==='paysage'){ pageW = 1123; pageH = 794; orientationLabel = 'Paysage'; } else { pageW = 794; pageH = 1123; orientationLabel = 'Portrait'; }
  applyPage(); toast('Orientation : '+o);
}
function setMargins(v){
  margins = v.split(',').map(Number);
  if(v === '60,70') marginLabel = 'Marges normales';
  else if(v === '30,35') marginLabel = 'Marges étroites';
  else marginLabel = 'Marges larges';
  applyPage();
}
function buildRuler(){
  const ruler = document.getElementById('ruler');
  ruler.style.width = pageW+'px';
  let html = '';
  const leftMargin = margins[1];
  const rightMargin = pageW - margins[1];
  html += `<div class="margin-zone" style="left:0;width:${leftMargin}px"></div>`;
  html += `<div class="margin-zone" style="left:${rightMargin}px;width:${leftMargin}px"></div>`;
  html += `<div class="margin-marker" style="left:${leftMargin}px"></div>`;
  html += `<div class="margin-marker" style="left:${rightMargin}px"></div>`;
  const cmCount = Math.floor(pageW / CM);
  for(let i=0; i<=cmCount; i++){
    const x = i*CM;
    html += `<div class="tick cm" style="left:${x}px"></div>`;
    if(i>0) html += `<div class="tnum" style="left:${x}px">${i}</div>`;
    if(x + CM/2 < pageW) html += `<div class="tick half" style="left:${x+CM/2}px"></div>`;
  }
  ruler.innerHTML = html;
}
function setZoom(v){
  zoomVal = Math.min(200, Math.max(50, v));
  document.getElementById('zoomWrap').style.zoom = zoomVal/100;
  document.getElementById('zoomSlider').value = zoomVal;
  document.getElementById('zoomLabel').textContent = zoomVal+'%';
}

/* ================= BANQUE D'EXERCICES ================= */
const H = { select: 'Sélectionnez d\'abord le texte avec la souris, puis ' };
function fmtTest(txt, tags){ return () => hasFormatted(txt, tags); }
function alignTest(txt, a){ return () => hasAlign(txt, a); }
function colorTest(txt, needBold, colorName='red'){ return () => checkColor(txt, needBold, colorName); }
function highlightTest(txt){ return () => checkHighlight(txt); }
function ulTest(min){ return () => { const l = editor.querySelector('ul'); return l && l.querySelectorAll('li').length >= min; }; }
function olTest(min){ return () => { const l = editor.querySelector('ol'); return l && l.querySelectorAll('li').length >= min; }; }
function tableTest(r,c){ return () => { const t = editor.querySelector('table'); return t && t.rows.length>=r && t.rows[0].cells.length>=c; }; }
function h1Test(txt){ return () => { const h = editor.querySelector('h1'); return h && h.textContent.includes(txt); }; }
function h2Test(txt){ return () => { const hs = editor.querySelectorAll('h2'); return [...hs].some(h=>h.textContent.includes(txt)); }; }
function hrTest(){ return () => !!editor.querySelector('hr'); }
function findAnchorElement(txt){
  const n = findText(txt);
  if(!n) return null;
  return n.parentElement.closest('p,h1,h2,h3,div,li,ul,ol,table') || n.parentElement;
}
function firstElementAfterText(txt, selector){
  const anchor = findAnchorElement(txt);
  if(!anchor) return null;
  return [...editor.querySelectorAll(selector)].find(el =>
    !!(anchor.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)
  ) || null;
}
function firstElementBeforeText(txt, selector){
  const anchor = findAnchorElement(txt);
  if(!anchor) return null;
  const matches = [...editor.querySelectorAll(selector)].filter(el =>
    !!(anchor.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING)
  );
  return matches.length ? matches[matches.length - 1] : null;
}
function listAfterTextTest(txt, tag, min){
  return () => {
    const list = firstElementAfterText(txt, tag);
    return !!(list && list.querySelectorAll('li').length >= min);
  };
}
function tableAfterTextTest(txt, r, c){
  return () => {
    const table = firstElementAfterText(txt, 'table');
    if(!table || !table.rows[0]) return false;
    const visualCols = [...table.rows[0].cells].reduce((sum, cell) => sum + Number(cell.colSpan || 1), 0);
    return table.rows.length >= r && visualCols >= c;
  };
}
function hrBeforeTextTest(txt){
  return () => !!firstElementBeforeText(txt, 'hr');
}
function fontTest(txt, family){
  return () => {
    const n = findText(txt); if(!n) return false;
    const f = (getComputedStyle(n.parentElement).fontFamily || '').toLowerCase();
    return f.includes(family.toLowerCase());
  };
}
function sizeAtLeastTest(txt, px){
  return () => {
    const n = findText(txt); if(!n) return false;
    return parseFloat(getComputedStyle(n.parentElement).fontSize) >= px;
  };
}
function lineSpacingTest(txt, val){
  return () => {
    const n = findText(txt); if(!n) return false;
    let el = n.parentElement;
    while(el && el !== editor){
      if(el.style && el.style.lineHeight === val) return true;
      el = el.parentElement;
    }
    return false;
  };
}
function tableStyleTest(cls){
  return () => !!editor.querySelector('table.' + cls);
}
function mergedCellTest(){
  return () => [...editor.querySelectorAll('td,th')].some(c =>
    Number(c.colSpan || 1) > 1 || Number(c.rowSpan || 1) > 1
  );
}
function cellShadeTest(){
  return () => [...editor.querySelectorAll('td,th')].some(c => c.style.backgroundColor);
}
function superscriptTest(txt){
  return () => {
    const n = findText(txt);
    if(!n) return false;
    let el = n.parentElement;
    while(el && el !== editor){
      if(el.tagName === 'SUP' || (el.style && el.style.verticalAlign === 'super')) return true;
      el = el.parentElement;
    }
    return false;
  };
}
function subscriptTest(txt){
  return () => {
    const n = findText(txt);
    if(!n) return false;
    let el = n.parentElement;
    while(el && el !== editor){
      if(el.tagName === 'SUB' || (el.style && el.style.verticalAlign === 'sub')) return true;
      el = el.parentElement;
    }
    return false;
  };
}
function smallCapsTest(txt){
  return () => {
    const n = findText(txt);
    if(!n) return false;
    const style = getComputedStyle(n.parentElement).fontVariant;
    return style.includes('small-caps');
  };
}
function findAndReplaceTest(find, replace){
  return () => {
    const regex = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const text = editor.innerText;
    return !regex.test(find) || regex.test(replace);
  };
}
function indentTest(txt, type, value){
  return () => {
    const n = findText(txt);
    if(!n) return false;
    const p = n.parentElement.closest('p,h1,h2,h3,li');
    if(!p) return false;
    if(type === 'left'){
      /* execCommand('indent') enveloppe le paragraphe dans un <blockquote
         style="margin:0 0 0 40px"> plutôt que de poser le margin sur le
         <p> lui-même : le margin ne se cascade pas via getComputedStyle,
         il faut donc remonter la chaîne d'ancêtres jusqu'à l'éditeur. */
      let el = p;
      while(el && el !== editor){
        if(parseFloat(getComputedStyle(el).marginLeft) >= value) return true;
        el = el.parentElement;
      }
      return false;
    }
    if(type === 'first') return parseFloat(p.style.textIndent) >= value;
    if(type === 'hanging') return parseFloat(p.style.marginLeft) >= value && parseFloat(p.style.textIndent) < 0;
    return false;
  };
}
function spacingTest(txt, before, after){
  return () => {
    const n = findText(txt);
    if(!n) return false;
    const p = n.parentElement.closest('p,h1,h2,h3,li');
    if(!p) return false;
    const style = getComputedStyle(p);
    const hasSpaceBefore = before === null || parseFloat(style.marginTop) >= before;
    const hasSpaceAfter = after === null || parseFloat(style.marginBottom) >= after;
    return hasSpaceBefore && hasSpaceAfter;
  };
}
function pageBreakAfterTest(txt){
  return () => {
    const n = findText(txt);
    if(!n) return false;
    const p = n.closest('p,h1,h2,h3');
    if(!p) return false;
    const next = p.nextElementSibling;
    return next && (getComputedStyle(next).pageBreakBefore === 'always' || next.style.pageBreakBefore === 'always');
  };
}
function dropCapTest(){
  return () => {
    const firstP = editor.querySelector('p,h1');
    if(!firstP) return false;
    const firstLetter = firstP.querySelector('span[style*="font-size"]');
    return firstLetter && parseFloat(getComputedStyle(firstLetter).fontSize) > 30;
  };
}
function bulletStyleTest(style){
  return () => {
    const ul = editor.querySelector('ul');
    if(!ul) return false;
    return ul.style.listStyleType === style || getComputedStyle(ul).listStyleType === style;
  };
}

const levelLabels = { debutant:'Niveau débutant', intermediaire:'Niveau intermédiaire', avance:'Niveau avancé', expert:'Niveau expert' };
function levelDotHtml(level){ return `<span class="lvl-dot lvl-${level}"></span>`; }


/* ================= NAVIGATION EXERCICES ================= */
function curEx(){ return exercises[currentLevel][currentEx]; }
function updateExTitle(){
  const list = exercises[currentLevel];
  document.getElementById('exTitle').textContent = `Exercice ${currentEx+1}/${list.length} : ${curEx().name}`;
  document.getElementById('levelBadge').innerHTML = levelDotHtml(currentLevel) + levelLabels[currentLevel] + ' · ' + curEx().name;
  updateDocumentChrome();
}
function changeEx(delta){
  const list = exercises[currentLevel];
  currentEx = (currentEx + delta + list.length) % list.length;
  prepareExercise();
}
function selectLevel(lvl){
  currentLevel = lvl; currentEx = 0;
  document.querySelectorAll('.level-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('lb-'+lvl).classList.add('active');
  prepareExercise();
}
function prepareExercise(){
  resetStats();
  renderConsignes([]);
  stopTimer(); seconds = 0; updateTimerDisplay();
  updateExTitle();
  exerciseLoaded = false;
  currentPageNumber = 1;
  editor.innerHTML = '<p style="color:#888">Cliquez sur « 📄 Charger » pour commencer l\'exercice « ' + curEx().name + ' »…</p>';
  updateCount();
  updateSelectionInfo();
  updateDocumentChrome();
  if(typeof updateTutorialHighlight === 'function') updateTutorialHighlight();
}
function resetStats(){ hintsUsed = new Set(); verifyCount = 0; modelViewed = false; completed = false; lastStates = []; updateHintCount(); }
function updateHintCount(){
  document.getElementById('hintCount').textContent = hintsUsed.size ? `💡 ${hintsUsed.size} indice${hintsUsed.size>1?'s':''}` : '';
}
function renderConsignes(states){
  lastStates = states;
  const cs = curEx().consignes;
  const consignesDiv = document.getElementById('consignes');
  consignesDiv.innerHTML = cs.map((c,i)=>`
    <div class="consigne ${states[i]?'ok':''}" data-idx="${i}">
      <div class="row1">
        <div class="check">${states[i]?'✓':''}</div>
        <div class="txt"><span class="num">${c.num}.</span> <span class="content"></span></div>
        <button class="hint-btn" onclick="toggleHint(${i})" title="Afficher un indice">💡</button>
      </div>
      <div class="hint-box ${hintsUsed.has(i)?'open':''}" id="hint-${i}">💡 ${c.hint}</div>
    </div>`).join('');
  cs.forEach((c, i) => {
    const content = consignesDiv.querySelector(`.consigne[data-idx="${i}"] .content`);
    if(content) content.innerHTML = c.txt;
  });
  const ok = states.filter(Boolean).length;
  document.getElementById('progress').style.width = (cs.length? ok/cs.length*100 : 0)+'%';
  document.getElementById('progressLabel').textContent = `${ok} / ${cs.length} consignes réussies`;
  return ok;
}
function toggleHint(i){
  const box = document.getElementById('hint-'+i);
  if(box.classList.contains('open')){ box.classList.remove('open'); }
  else { box.classList.add('open'); hintsUsed.add(i); updateHintCount(); }
}
function loadExercise(){
  editor.innerHTML = curEx().text.split('\n').map(l => l.trim()==='' ? '<p><br></p>' : '<p>'+escapeHtml(l)+'</p>').join('');
  resetStats();
  renderConsignes([]);
  exerciseLoaded = true;
  currentPageNumber = 1;
  updateCount();
  updateDocumentChrome();
  seconds = 0; startTimer();
  toast('Exercice chargé ! Le chrono est lancé ⏱');
  if(typeof updateTutorialHighlight === 'function') updateTutorialHighlight();
}

/* ================= CHRONO ================= */
function startTimer(){ stopTimer(); timerInt = setInterval(()=>{ seconds++; updateTimerDisplay(); }, 1000); updateTimerDisplay(); }
function stopTimer(){ clearInterval(timerInt); }
function updateTimerDisplay(){
  const m = String(Math.floor(seconds/60)).padStart(2,'0');
  const s = String(seconds%60).padStart(2,'0');
  document.getElementById('timer').textContent = `⏱ ${m}:${s}`;
}
function timeStr(){ const m = Math.floor(seconds/60), s = seconds%60; return (m>0? m+' min ':'') + s + ' s'; }

/* ================= MOTEUR DE VERIFICATION ================= */
/* Recherche tolérante : trouve les nœuds texte couvrant la 1re occurrence
   de txt dans le texte concaténé (le texte peut être fragmenté en
   plusieurs balises par les manipulations de l'élève). */
function findTextNodes(txt){
  const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
  const entries = [];
  let full = '', n;
  while(n = walker.nextNode()){
    entries.push({ node: n, start: full.length });
    full += n.textContent.replace(/\u00a0/g, ' ');
  }
  const idx = full.indexOf(txt);
  if(idx === -1) return null;
  const end = idx + txt.length;
  return entries
    .filter(e => e.start < end && e.start + e.node.textContent.length > idx)
    .map(e => e.node);
}
function findText(txt){
  const nodes = findTextNodes(txt);
  return nodes ? nodes[0] : null;
}
function nodeMeetsFormat(node, tags){
  let el = node.parentElement;
  while(el && el !== editor){
    if(tags.includes(el.tagName)) return true;
    const s = getComputedStyle(el);
    if(tags.includes('B') && parseInt(s.fontWeight)>=600) return true;
    if(tags.includes('I') && s.fontStyle==='italic') return true;
    if(tags.includes('U') && s.textDecorationLine.includes('underline')) return true;
    if(tags.includes('S') && s.textDecorationLine.includes('line-through')) return true;
    el = el.parentElement;
  }
  return false;
}
function hasFormatted(txt, tags){
  const nodes = findTextNodes(txt);
  return !!nodes && nodes.every(node => nodeMeetsFormat(node, tags));
}
function hasAlign(txt, align){
  const nodes = findTextNodes(txt);
  if(!nodes) return false;
  return nodes.every(node => {
    let el = node.parentElement;
    while(el && el !== editor){
      if(getComputedStyle(el).textAlign === align) return true;
      el = el.parentElement;
    }
    return false;
  });
}
function colorMatchesName(rgbString, name){
  const m = (rgbString||'').match(/rgb\((\d+),\s*(\d+),\s*(\d+)/);
  if(!m) return false;
  const r = +m[1], g = +m[2], b = +m[3];
  if(name === 'red') return r>150 && g<100 && b<100;
  if(name === 'green') return g>90 && g>r+20 && g>b+20;
  if(name === 'blue') return b>90 && b>r+20 && b>g+10;
  return false;
}
const FONT_COLOR_NAMES = {
  red: ['red','#ff0000','#f00'],
  green: ['green','#00ff00','#008000'],
  blue: ['blue','#0000ff','#00f']
};
function checkColor(txt, needBold, colorName='red'){
  const nodes = findTextNodes(txt);
  if(!nodes) return false;
  return nodes.every(node => {
    let el = node.parentElement, bold=false, matched=false;
    while(el && el !== editor){
      const s = getComputedStyle(el);
      if(['B','STRONG'].includes(el.tagName) || parseInt(s.fontWeight)>=600) bold=true;
      if(el.tagName==='FONT' && el.color && (FONT_COLOR_NAMES[colorName]||[]).includes(el.color.toLowerCase())) matched=true;
      if(colorMatchesName(s.color, colorName)) matched=true;
      el = el.parentElement;
    }
    return matched && (!needBold || bold);
  });
}
function checkHighlight(txt){
  const nodes = findTextNodes(txt);
  if(!nodes) return false;
  return nodes.every(node => {
    let el = node.parentElement;
    while(el && el !== editor){
      const bg = getComputedStyle(el).backgroundColor;
      if(bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent' && bg !== 'rgb(255, 255, 255)') return true;
      el = el.parentElement;
    }
    return false;
  });
}
function computeStars(){
  let stars = 3;
  if(hintsUsed.size >= 3 || modelViewed) stars--;
  if(verifyCount > 6) stars--;
  return Math.max(1, stars);
}
function verify(showFeedback){
  if(!exerciseLoaded){ toast('Chargez d\'abord l\'exercice !'); return; }
  if(showFeedback) verifyCount++;
  const cs = curEx().consignes;
  const states = cs.map(c => { try{ return c.test(); }catch(e){ return false; } });
  const ok = renderConsignes(states);
  if(!showFeedback) return;
  if(ok === cs.length && !completed){
    completed = true;
    stopTimer();
    const stars = computeStars();
    document.getElementById('victoryStars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3-stars);
    document.getElementById('victoryText').textContent = `« ${curEx().name} » réussi en ${timeStr()} !`;
    document.getElementById('victoryDetail').textContent =
      `${hintsUsed.size} indice(s) utilisé(s) · ${verifyCount} vérification(s)` + (modelViewed ? ' · modèle consulté' : '');
    const isLastEx = currentEx === exercises[currentLevel].length-1;
    const isLastLevel = currentLevel === 'expert';
    document.getElementById('nextBtn').textContent = isLastEx ? (isLastLevel ? '🏆 Terminé !' : 'Niveau suivant ➜') : 'Exercice suivant ➜';
    document.getElementById('victory').classList.add('open');
  } else if(ok === cs.length){
    toast('🎉 Toujours parfait !', true);
  } else {
    toast(`${ok}/${cs.length} réussies — continuez !`);
  }
}
function closeVictory(next){
  document.getElementById('victory').classList.remove('open');
  if(!next) return;
  const list = exercises[currentLevel];
  if(currentEx < list.length-1){
    currentEx++; prepareExercise(); loadExercise();
  } else {
    const order = ['debutant','intermediaire','avance','expert'];
    const i = order.indexOf(currentLevel);
    if(i < order.length-1){ selectLevel(order[i+1]); loadExercise(); }
    else toast('Vous avez terminé tous les exercices, félicitations ! 🏆', true);
  }
}

/* ================= MODELE ================= */
function showModel(){
  if(!exerciseLoaded){ toast('Chargez d\'abord l\'exercice !'); return; }
  modelViewed = true;
  document.getElementById('modelBody').innerHTML = curEx().model;
  document.getElementById('modelModal').classList.add('open');
}

/* ================= EXPORT + RAPPORT ================= */
function exportDoc(){
  if(!exerciseLoaded){ toast('Chargez d\'abord l\'exercice !'); return; }
  verify(false);
  const cs = curEx().consignes;
  const ok = lastStates.filter(Boolean).length;
  const name = document.getElementById('studentName').value.trim() || 'Élève (nom non renseigné)';
  const date = new Date().toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'});
  const stars = completed ? '⭐'.repeat(computeStars()) : '—';
  const lignes = cs.map((c,i) =>
    `<tr><td>${c.num}</td><td>${c.txt.replace(/<[^>]+>/g,'')}</td><td style="text-align:center;color:${lastStates[i]?'#2e7d32':'#c62828'}">${lastStates[i]?'✔ Réussie':'✘ Non faite'}</td></tr>`
  ).join('');
  const rapport = `
  <div style="border:2px solid #2b579a;border-radius:10px;padding:20px;margin-bottom:30px;background:#f7f9fc">
    <h2 style="color:#2b579a;margin-bottom:12px">📋 Rapport de résultats</h2>
    <table style="width:100%;border:none;margin-bottom:14px"><tr>
      <td style="border:none"><b>Élève :</b> ${escapeHtml(name)}</td>
      <td style="border:none"><b>Date :</b> ${date}</td></tr><tr>
      <td style="border:none"><b>Exercice :</b> ${levelLabels[currentLevel]} — ${curEx().name}</td>
      <td style="border:none"><b>Temps :</b> ${completed ? timeStr() : timeStr()+' (non terminé)'}</td></tr><tr>
      <td style="border:none"><b>Score :</b> ${ok} / ${cs.length} consignes</td>
      <td style="border:none"><b>Étoiles :</b> ${stars}</td></tr><tr>
      <td style="border:none"><b>Indices utilisés :</b> ${hintsUsed.size}</td>
      <td style="border:none"><b>Vérifications :</b> ${verifyCount}${modelViewed ? ' · modèle consulté' : ''}</td></tr>
    </table>
    <table style="width:100%">
      <tr style="background:#2b579a;color:#fff"><th>N°</th><th>Consigne</th><th>Résultat</th></tr>
      ${lignes}
    </table>
  </div>
  <h2 style="color:#2b579a">📄 Travail de l'élève</h2><hr style="margin-bottom:20px">`;
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Rapport — ${escapeHtml(name)}</title>
<style>body{font-family:Arial,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;line-height:1.6}table{border-collapse:collapse}td,th{border:1px solid #999;padding:6px 10px}img{max-width:100%}</style>
</head><body>${rapport}${editor.innerHTML}</body></html>`;
  const blob = new Blob([html], {type:'text/html'});
  const a = document.createElement('a');
  const safeName = name.replace(/[^a-zA-Z0-9àâéèêëîïôùûüç \-]/g,'').trim().replace(/\s+/g,'-') || 'eleve';
  a.href = URL.createObjectURL(blob);
  a.download = `rapport-${safeName}-${currentLevel}-ex${currentEx+1}.html`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Travail + rapport exportés 💾');
}

/* ================= TABLEAU ================= */
function openTableModal(){
  saveSelection();
  openModal('tableModal');
}
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }
function insertTable(){
  const r = Math.min(15, Math.max(1, +document.getElementById('tRows').value||3));
  const c = Math.min(10, Math.max(1, +document.getElementById('tCols').value||3));
  let html = `<table class="${activeTableStyle}">`;
  for(let i=0;i<r;i++){ html+='<tr>'; for(let j=0;j<c;j++) html+= i===0 ? '<th><br></th>' : '<td><br></td>'; html+='</tr>'; }
  html += '</table><p><br></p>';
  insertHtmlAtSelection(html);
  closeModal('tableModal');
}

/* ================= DIVERS ================= */
function updateCount(){
  const t = editor.innerText.trim();
  const words = t ? t.split(/\s+/).length : 0;
  const paragraphs = [...editor.querySelectorAll('p,h1,h2,h3,li')].filter(el => el.textContent.trim() !== '').length;
  const approxPages = getApproxPageCount();
  document.getElementById('wordCount').textContent = `${words} mot${words>1?'s':''} · ${t.length} caractère${t.length>1?'s':''}`;
  document.getElementById('docStats').textContent = `${paragraphs} paragraphe${paragraphs>1?'s':''}`;
  document.getElementById('pageInfo').textContent = `Page ${currentPageNumber} sur ${approxPages}`;
  updateDocumentChrome();
}
function escapeHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
let toastTimer;
function toast(msg, win=false){
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = 'toast show'+(win?' win':'');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> t.className='toast', 3000);
}

applyPage();
setZoom(100);
renderRecentColors();
updateSelectionInfo();
updateCursorInfo();
syncTableToolsVisibility();
updateTableContextInfo();
updateToolbarState();
