const pptxgen = require('pptxgenjs');
const path = require('path');
const D = require('./data.js');

// ---------- Charte graphique Digital Passengers ----------
const FONT = 'Trebuchet MS';
const C = {
  rouge: 'D54428',
  rougeFonce: 'B02C20',
  corail: 'FE6449',
  navy: '242538',
  mauve: 'CED3DF',
  grisTexte: '717296',
  white: 'FFFFFF',
  positifVal: '3B6D11', positifBg: 'EAF3DE',
  attentionVal: '854F0B', attentionBg: 'FAEEDA',
  dangerVal: 'A32D2D', dangerBg: 'FCEBEB',
  infoVal: '185FA5', infoBg: 'E6F1FB',
};

const OWNER_COLOR = { '16292471': C.rouge, '19329620': C.navy };
const ownerName = (id) => D.owners[id] || id;

const pptx = new pptxgen();
pptx.defineLayout({ name: 'DP_16x9', width: 10, height: 5.625 });
pptx.layout = 'DP_16x9';
const PW = 10, PH = 5.625;

let pageNum = 0;

// ---------- Helpers ----------
function al(align) { return { align }; }

function topBar(slide, kicker, title) {
  slide.background = { color: C.white };
  slide.addShape('rect', { x: 0, y: 0, w: PW, h: 0.62, fill: { color: C.navy }, line: { type: 'none' } });
  slide.addShape('rect', { x: 0, y: 0.62, w: PW, h: 0.045, fill: { color: C.rouge }, line: { type: 'none' } });
  slide.addText(kicker.toUpperCase(), { x: 0.4, y: 0.06, w: 6, h: 0.24, fontFace: FONT, fontSize: 10, color: C.corail, bold: true, charSpacing: 1 });
  slide.addText(title, { x: 0.4, y: 0.26, w: 9.2, h: 0.36, fontFace: FONT, fontSize: 19, color: C.white, bold: true });
}

function dash(slide, x, y, w, color) {
  slide.addShape('line', { x, y, w, h: 0, line: { color: color || C.mauve, width: 1 } });
}

function pn(slide) {
  pageNum += 1;
  slide.addText(String(pageNum), { x: PW - 0.6, y: PH - 0.34, w: 0.4, h: 0.24, fontFace: FONT, fontSize: 9, color: C.grisTexte, align: 'right' });
  slide.addText('Digital Passengers — Bilan Commercial', { x: 0.4, y: PH - 0.34, w: 5, h: 0.24, fontFace: FONT, fontSize: 9, color: C.grisTexte });
}

function newSlide() {
  const s = pptx.addSlide();
  return s;
}

function contentHeader(kicker, title) {
  const s = newSlide();
  topBar(s, kicker, title);
  pn(s);
  return s;
}

function section(kicker, title, subtitle) {
  const s = newSlide();
  s.background = { color: C.navy };
  s.addShape('rect', { x: 0, y: 2.35, w: PW, h: 0.06, fill: { color: C.rouge }, line: { type: 'none' } });
  s.addText(kicker.toUpperCase(), { x: 0.7, y: 1.7, w: 8.6, h: 0.4, fontFace: FONT, fontSize: 14, color: C.corail, bold: true, charSpacing: 2, align: 'left' });
  s.addText(title, { x: 0.7, y: 2.55, w: 8.6, h: 0.8, fontFace: FONT, fontSize: 30, color: C.white, bold: true });
  if (subtitle) {
    s.addText(subtitle, { x: 0.7, y: 3.35, w: 8.6, h: 0.5, fontFace: FONT, fontSize: 13, color: C.mauve });
  }
  pn(s);
  return s;
}

// KPI tile
function kpi(slide, x, y, w, h, label, value, opts) {
  opts = opts || {};
  const bg = opts.bg || C.infoBg;
  const val = opts.val || C.infoVal;
  slide.addShape('roundRect', { x, y, w, h, rectRadius: 0.06, fill: { color: bg }, line: { type: 'none' } });
  slide.addText(label, { x: x + 0.15, y: y + 0.1, w: w - 0.3, h: 0.3, fontFace: FONT, fontSize: 10.5, color: C.grisTexte, bold: true });
  slide.addText(value, { x: x + 0.15, y: y + 0.36, w: w - 0.3, h: h - 0.55, fontFace: FONT, fontSize: opts.fontSize || 20, color: val, bold: true, valign: 'top' });
  if (opts.sub) {
    slide.addText(opts.sub, { x: x + 0.15, y: y + h - 0.3, w: w - 0.3, h: 0.34, fontFace: FONT, fontSize: 8.5, color: C.grisTexte, valign: 'top' });
  }
}

function scoreBadgeStyle(tier) {
  if (tier === 'bon') return { bg: C.positifBg, val: C.positifVal, label: 'Sain' };
  if (tier === 'moyen') return { bg: C.infoBg, val: C.infoVal, label: 'À surveiller' };
  if (tier === 'fragile') return { bg: C.attentionBg, val: C.attentionVal, label: 'Fragile' };
  return { bg: C.dangerBg, val: C.dangerVal, label: 'Zombie' };
}

function actionRow(slide, y, owner, text, tag) {
  const color = OWNER_COLOR[owner] || C.grisTexte;
  slide.addShape('rect', { x: 0.4, y: y + 0.03, w: 0.08, h: 0.42, fill: { color }, line: { type: 'none' } });
  if (tag) {
    slide.addShape('roundRect', { x: 0.58, y, w: 1.05, h: 0.26, rectRadius: 0.04, fill: { color: C.dangerBg }, line: { type: 'none' } });
    slide.addText(tag, { x: 0.58, y, w: 1.05, h: 0.26, fontFace: FONT, fontSize: 8, bold: true, color: C.dangerVal, align: 'center', valign: 'middle' });
    slide.addText(text, { x: 1.75, y: y - 0.02, w: 7.85, h: 0.5, fontFace: FONT, fontSize: 11.5, color: C.navy, valign: 'top' });
  } else {
    slide.addText(text, { x: 0.58, y: y - 0.02, w: 9.0, h: 0.5, fontFace: FONT, fontSize: 11.5, color: C.navy, valign: 'top' });
  }
}

function fmtEUR(n) {
  return Math.round(n).toLocaleString('fr-FR') + ' €';
}
function fmtEUR2(n) {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}
function fmtDate(d) {
  const [y, m, day] = d.split('-');
  return `${day}/${m}/${y}`;
}

// ==================================================================
// DERIVED CALCULATIONS
// ==================================================================
const caSemaine = D.wonDeals.reduce((a, d) => a + d.amount, 0);
const caPerduSemaine = D.lostDeals.reduce((a, d) => a + d.amount, 0);
const gapRestant = D.objectifs.caSigneAnnuel - D.caYtdNet;
const pctObjectif = D.caYtdNet / D.objectifs.caSigneAnnuel;
const moisRestants = 5; // 12 - 7 (juillet)
const rythmeRequis = gapRestant / moisRestants;

const tresorerieYtd = D.caYtdNet; // Jan-Juil = 100% standard & J+30
const gapTresorerie = D.objectifs.tresorerieEncaissee - tresorerieYtd;

const RATE = {
  standard: { sept: 0.73, oct: 0.60 },
  j30: { sept: 0.60, oct: 0.40 },
};

function scenario(pct, split) {
  // split: {sept: fraction of gapRestant, oct: fraction}
  const stdEnc = gapRestant * split.sept * RATE.standard.sept + gapRestant * split.oct * RATE.standard.oct;
  const j30Enc = gapRestant * split.sept * RATE.j30.sept + gapRestant * split.oct * RATE.j30.oct;
  return {
    label: pct,
    stdEnc, j30Enc,
    stdTotal: tresorerieYtd + stdEnc,
    j30Total: tresorerieYtd + j30Enc,
  };
}
const scenarios = [
  scenario('100% en septembre', { sept: 1, oct: 0 }),
  scenario('Réparti sept/oct (50/50)', { sept: 0.5, oct: 0.5 }),
  scenario('100% en octobre', { sept: 0, oct: 1 }),
];

const pipelineTotal = D.pipelineMain.reduce((a, d) => a + d.amount, 0);
const zombies = D.pipelineMain.filter((d) => d.tier === 'critique');

// ==================================================================
// SLIDE 1 — COVER
// ==================================================================
{
  const s = newSlide();
  s.background = { color: C.navy };
  s.addShape('rect', { x: 0, y: 0, w: PW, h: 0.12, fill: { color: C.rouge }, line: { type: 'none' } });
  s.addShape('rect', { x: 0, y: PH - 0.12, w: PW, h: 0.12, fill: { color: C.corail }, line: { type: 'none' } });
  s.addText('DIGITAL PASSENGERS', { x: 0.7, y: 1.55, w: 8.6, h: 0.4, fontFace: FONT, fontSize: 14, color: C.corail, bold: true, charSpacing: 2 });
  s.addText('Bilan Commercial Hebdomadaire', { x: 0.7, y: 1.95, w: 8.6, h: 0.75, fontFace: FONT, fontSize: 32, color: C.white, bold: true });
  s.addText(`Semaine du ${fmtDate(D.windowStart)} au ${fmtDate(D.windowEnd)}`, { x: 0.7, y: 2.75, w: 8.6, h: 0.4, fontFace: FONT, fontSize: 15, color: C.mauve });
  dash(s, 0.7, 3.35, 3.2, C.rouge);
  s.addText([
    { text: `CA signé cette semaine : `, options: { color: C.mauve, fontSize: 12 } },
    { text: `${fmtEUR(caSemaine)}`, options: { color: C.white, fontSize: 12, bold: true } },
    { text: `   ·   CA YTD : `, options: { color: C.mauve, fontSize: 12 } },
    { text: `${fmtEUR(D.caYtdNet)} (${(pctObjectif * 100).toFixed(1)}% obj.)`, options: { color: C.white, fontSize: 12, bold: true } },
  ], { x: 0.7, y: 3.55, w: 8.6, h: 0.4 });
  s.addText('Document interne — usage Digital Passengers uniquement.', { x: 0.7, y: PH - 0.55, w: 8.6, h: 0.3, fontFace: FONT, fontSize: 9, color: C.grisTexte });
}

// ==================================================================
// SLIDE 2 — AGENDA
// ==================================================================
{
  const s = contentHeader('Sommaire', 'Agenda de la semaine');
  const items = [
    '1. KPIs macro & objectifs 2026 (CA signé + trésorerie, standard vs J+30)',
    '2. Détail des gains et pertes de la semaine',
    '3. Saisonnalité — lecture de la période',
    '4. Pipeline ouvert & score de sentiment par deal',
    '5. Leads de la semaine — segmentation commercial / marketing',
    '6. État du cold mailing',
    '7. Plan d\'action Marc & Thomas + trajectoire H2',
  ];
  let y = 1.05;
  items.forEach((it) => {
    s.addShape('rect', { x: 0.4, y: y + 0.06, w: 0.14, h: 0.14, fill: { color: C.rouge }, line: { type: 'none' } });
    s.addText(it, { x: 0.75, y, w: 8.6, h: 0.42, fontFace: FONT, fontSize: 14, color: C.navy });
    y += 0.56;
  });
}

// ==================================================================
// SECTION — MACRO
// ==================================================================
section('Partie 1', 'KPIs Macro & Trésorerie', 'Objectifs 2026 : 730 000 € signés · 687 000 € encaissés');

// ==================================================================
// SLIDE — KPIs macro
// ==================================================================
{
  const s = contentHeader('KPIs Macro', 'Où en est l\'agence sur ses objectifs 2026 ?');
  kpi(s, 0.4, 1.0, 2.95, 1.1, 'CA SIGNÉ YTD', fmtEUR(D.caYtdNet), { bg: C.infoBg, val: C.infoVal, fontSize: 19, sub: `${(pctObjectif * 100).toFixed(1)}% de l'objectif 730 000 €` });
  kpi(s, 3.5, 1.0, 2.95, 1.1, 'GAP RESTANT (CA)', fmtEUR(gapRestant), { bg: C.attentionBg, val: C.attentionVal, fontSize: 19, sub: `Rythme requis : ${fmtEUR(rythmeRequis)} / mois sur 5 mois` });
  kpi(s, 6.6, 1.0, 2.95, 1.1, 'CA SEMAINE', fmtEUR(caSemaine), { bg: C.positifBg, val: C.positifVal, fontSize: 19, sub: `${D.wonDeals.length} deal(s) gagné(s) — 0 € perdu` });

  s.addText('TRÉSORERIE ENCAISSÉE — STANDARD vs J+30', { x: 0.4, y: 2.35, w: 9.2, h: 0.3, fontFace: FONT, fontSize: 12, color: C.navy, bold: true });
  dash(s, 0.4, 2.68, 9.2, C.mauve);

  // table standard vs j30
  const colX = [0.4, 3.55, 6.7];
  const colW = 3.0;
  const rowY = 2.85;
  kpi(s, colX[0], rowY, colW, 1.0, 'ENCAISSÉ YTD (les deux versions)', fmtEUR(tresorerieYtd), { bg: C.infoBg, val: C.infoVal, fontSize: 16, sub: 'Jan-Juil = 100% encaissé (standard & J+30)' });
  kpi(s, colX[1], rowY, colW, 1.0, 'GAP TRÉSORERIE', fmtEUR(gapTresorerie), { bg: C.attentionBg, val: C.attentionVal, fontSize: 16, sub: `Objectif 687 000 € — reste à encaisser` });
  kpi(s, colX[2], rowY, colW, 1.0, 'RATIO GAIN/PERTE SEMAINE', '100%', { bg: C.positifBg, val: C.positifVal, fontSize: 16, sub: 'Aucune perte cette semaine (0 deal perdu)' });

  s.addText('⚠ Signal : signer 100% du gap CA (132 349 €) en septembre couvre l\'objectif trésorerie en version standard, mais reste sous l\'objectif de ~9 940 € en version J+30 (voir slide suivante).', { x: 0.4, y: 4.05, w: 9.2, h: 0.55, fontFace: FONT, fontSize: 10.5, color: C.dangerVal, italic: true });
}

// ==================================================================
// SLIDE — Scénarios sept-oct standard vs J+30
// ==================================================================
{
  const s = contentHeader('Trésorerie H2', 'Montant à signer sept-oct : 3 scénarios (standard vs J+30)');
  s.addText(`Gap CA restant à signer d'ici fin d'année : ${fmtEUR2(gapRestant)}`, { x: 0.4, y: 0.95, w: 9.2, h: 0.3, fontFace: FONT, fontSize: 12.5, color: C.navy, bold: true });

  const headers = ['Scénario', 'Encaissé std.', 'Total tréso. std.', 'Encaissé J+30', 'Total tréso. J+30'];
  const rows = [headers.map((h) => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.navy }, fontSize: 10.5, align: 'center' } }))];
  scenarios.forEach((sc) => {
    const stdOk = sc.stdTotal >= D.objectifs.tresorerieEncaissee;
    const j30Ok = sc.j30Total >= D.objectifs.tresorerieEncaissee;
    rows.push([
      { text: sc.label, options: { fontSize: 10.5, color: C.navy, bold: true } },
      { text: fmtEUR(sc.stdEnc), options: { fontSize: 10.5, color: C.navy, align: 'center' } },
      { text: fmtEUR(sc.stdTotal), options: { fontSize: 10.5, color: stdOk ? C.positifVal : C.dangerVal, bold: true, align: 'center', fill: { color: stdOk ? C.positifBg : C.dangerBg } } },
      { text: fmtEUR(sc.j30Enc), options: { fontSize: 10.5, color: C.navy, align: 'center' } },
      { text: fmtEUR(sc.j30Total), options: { fontSize: 10.5, color: j30Ok ? C.positifVal : C.dangerVal, bold: true, align: 'center', fill: { color: j30Ok ? C.positifBg : C.dangerBg } } },
    ]);
  });
  s.addTable(rows, { x: 0.4, y: 1.35, w: 9.2, colW: [2.2, 1.75, 1.85, 1.75, 1.85], fontFace: FONT, border: { type: 'solid', color: C.mauve, pt: 0.5 }, autoPage: false, rowH: 0.5 });

  s.addText(`Objectif trésorerie : ${fmtEUR(D.objectifs.tresorerieEncaissee)}  ·  Encaissé YTD (base commune) : ${fmtEUR(tresorerieYtd)}`, { x: 0.4, y: 3.55, w: 9.2, h: 0.3, fontFace: FONT, fontSize: 10, color: C.grisTexte });

  s.addShape('roundRect', { x: 0.4, y: 3.95, w: 9.2, h: 1.1, rectRadius: 0.06, fill: { color: C.dangerBg }, line: { type: 'none' } });
  s.addText([
    { text: 'À noter : ', options: { bold: true, color: C.dangerVal, fontSize: 11 } },
    { text: `en J+30, même en signant 100% du gap CA en septembre, l'objectif trésorerie (687 000 €) n'est pas atteint (manque ${fmtEUR(D.objectifs.tresorerieEncaissee - scenarios[0].j30Total)}). Pour l'atteindre via un scénario "100% septembre" en J+30, il faudrait signer ~${fmtEUR(gapTresorerie / RATE.j30.sept)} de CA (soit ${fmtEUR(gapTresorerie / RATE.j30.sept - gapRestant)} de plus que le strict nécessaire pour l'objectif CA).`, options: { color: C.navy, fontSize: 10.5 } },
  ], { x: 0.6, y: 4.08, w: 8.8, h: 0.9, fontFace: FONT, valign: 'top' });
}

// ==================================================================
// SLIDE — Gains / Pertes de la semaine
// ==================================================================
{
  const s = contentHeader('Détail semaine', `Gains & pertes — semaine du ${fmtDate(D.windowStart)} au ${fmtDate(D.windowEnd)}`);
  s.addText([
    { text: 'GAINS  ', options: { bold: true, color: C.positifVal, fontSize: 13 } },
    { text: `${fmtEUR(caSemaine)}  ·  ${D.wonDeals.length} deal(s)`, options: { color: C.navy, fontSize: 13 } },
  ], { x: 0.4, y: 0.9, w: 9.2, h: 0.3 });

  const headers = ['Deal', 'Montant', 'Offre', 'Date', 'Owner'];
  const rows = [headers.map((h) => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.positifVal }, fontSize: 10, align: 'center' } }))];
  D.wonDeals.forEach((d) => {
    rows.push([
      { text: [{ text: 'NEW  ', options: { bold: true, color: C.positifVal, fontSize: 8 } }, { text: d.name, options: { color: C.navy, fontSize: 10 } }] },
      { text: fmtEUR(d.amount), options: { fontSize: 10, align: 'center', bold: true, color: C.navy } },
      { text: d.offre, options: { fontSize: 9.5, align: 'center', color: C.grisTexte } },
      { text: fmtDate(d.closedate), options: { fontSize: 9.5, align: 'center', color: C.grisTexte } },
      { text: ownerName(d.owner), options: { fontSize: 9.5, align: 'center', color: OWNER_COLOR[d.owner] || C.navy, bold: true } },
    ]);
  });
  s.addTable(rows, { x: 0.4, y: 1.25, w: 9.2, colW: [4.1, 1.4, 1.6, 1.1, 1.0], fontFace: FONT, border: { type: 'solid', color: C.mauve, pt: 0.5 }, autoPage: false, rowH: 0.4 });

  const lostY = 1.25 + 0.4 * (rows.length) + 0.35;
  s.addText([
    { text: 'PERTES  ', options: { bold: true, color: C.dangerVal, fontSize: 13 } },
    { text: `${fmtEUR(caPerduSemaine)}  ·  ${D.lostDeals.length} deal(s)`, options: { color: C.navy, fontSize: 13 } },
  ], { x: 0.4, y: lostY, w: 9.2, h: 0.3 });
  s.addShape('roundRect', { x: 0.4, y: lostY + 0.38, w: 9.2, h: 0.55, rectRadius: 0.06, fill: { color: C.positifBg }, line: { type: 'none' } });
  s.addText('Aucun deal perdu cette semaine — 100% de transformation sur les deals clôturés.', { x: 0.6, y: lostY + 0.38, w: 8.8, h: 0.55, fontFace: FONT, fontSize: 11, color: C.positifVal, bold: true, valign: 'middle' });
}

// ==================================================================
// SECTION — SAISONNALITE
// ==================================================================
section('Partie 2', 'Saisonnalité', 'Lecture de la période mi-juillet');

{
  const s = contentHeader('Saisonnalité', 'Mi-juillet : dernière ligne droite avant la coupure estivale');
  const bullets = [
    { t: 'Fenêtre courte avant août', d: 'Les décideurs (Angélique, DAF, dirigeants PME/ETI) commencent à réduire leur disponibilité mi-juillet — les 2 semaines qui viennent sont la dernière fenêtre utile pour closer avant la coupure d\'août.' },
    { t: 'Momentum positif à capitaliser', d: `4 signatures cette semaine (${fmtEUR(caSemaine)}), toutes portées par Marc — profiter de cette dynamique pour pousser les deals à proba élevée (Conseils Ads MN, Tajan, Inter Invest) avant la pause estivale.` },
    { t: 'Août : mode qualification, pas closing', d: 'Historiquement l\'été ralentit la prise de décision B2B — recentrer l\'effort sur la qualification des leads entrants et la préparation du pipeline plutôt que sur du closing forcé.' },
    { t: 'Rentrée de septembre = pivot trésorerie', d: `Le taux d'encaissement 2026 chute fortement après juillet (73% std / 60% J+30 en septembre, puis moins). Chaque semaine de retard sur la signature du gap restant (${fmtEUR(gapRestant)}) coûte cher en trésorerie — préparer maintenant les dossiers qui doivent signer en septembre.` },
  ];
  let y = 1.0;
  bullets.forEach((b) => {
    s.addShape('roundRect', { x: 0.4, y, w: 9.2, h: 0.92, rectRadius: 0.06, fill: { color: C.infoBg }, line: { type: 'none' } });
    s.addText(b.t, { x: 0.6, y: y + 0.08, w: 8.8, h: 0.3, fontFace: FONT, fontSize: 12.5, bold: true, color: C.infoVal });
    s.addText(b.d, { x: 0.6, y: y + 0.38, w: 8.8, h: 0.53, fontFace: FONT, fontSize: 10, color: C.navy, valign: 'top' });
    y += 1.05;
  });
}

// ==================================================================
// SECTION — PIPELINE
// ==================================================================
section('Partie 3', 'Pipeline Ouvert', `${D.pipelineMain.length} deals actifs · ${fmtEUR(pipelineTotal)} · ${zombies.length} zombie(s)`);

{
  const s = contentHeader('Pipeline', 'Pipeline ouvert & score de sentiment (estimation qualitative)');
  s.addText('Score = probabilité (40%) + fraîcheur des notes + timing de clôture. Estimation qualitative de l\'agent — pas un champ HubSpot officiel. Pipeline partenaire exclu (traité à part ci-dessous).', { x: 0.4, y: 0.9, w: 9.2, h: 0.35, fontFace: FONT, fontSize: 9, italic: true, color: C.grisTexte });

  const headers = ['Deal', 'Montant', 'Owner', 'Clôture', 'Score', 'Statut', 'Évolution'];
  const rows = [headers.map((h) => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.navy }, fontSize: 9.5, align: 'center' } }))];
  D.pipelineMain
    .slice()
    .sort((a, b) => b.amount - a.amount)
    .forEach((d) => {
      const st = scoreBadgeStyle(d.tier);
      rows.push([
        { text: d.name, options: { fontSize: 9, color: C.navy } },
        { text: fmtEUR(d.amount), options: { fontSize: 9.5, align: 'center', bold: true, color: C.navy } },
        { text: ownerName(d.owner), options: { fontSize: 8.5, align: 'center', color: OWNER_COLOR[d.owner] } },
        { text: fmtDate(d.closedate), options: { fontSize: 8.5, align: 'center', color: C.grisTexte } },
        { text: String(d.score), options: { fontSize: 9.5, align: 'center', bold: true, color: st.val, fill: { color: st.bg } } },
        { text: st.label, options: { fontSize: 8.5, align: 'center', bold: true, color: st.val, fill: { color: st.bg } } },
        { text: 'Baseline*', options: { fontSize: 8, align: 'center', italic: true, color: C.grisTexte } },
      ]);
    });
  s.addTable(rows, { x: 0.4, y: 1.32, w: 9.2, colW: [3.2, 1.15, 1.15, 0.95, 0.65, 1.15, 0.95], fontFace: FONT, border: { type: 'solid', color: C.mauve, pt: 0.5 }, autoPage: false, rowH: 0.36 });

  s.addText('* Premier relevé de la routine : aucun snapshot antérieur en mémoire, l\'historique d\'évolution (hausse/baisse/stable) démarrera au prochain run.', { x: 0.4, y: 4.75, w: 9.2, h: 0.3, fontFace: FONT, fontSize: 8.5, italic: true, color: C.grisTexte });
}

{
  const s = contentHeader('Pipeline', 'Zoom : deal zombie & pipeline partenaire');
  s.addShape('roundRect', { x: 0.4, y: 0.95, w: 9.2, h: 1.15, rectRadius: 0.06, fill: { color: C.dangerBg }, line: { type: 'none' } });
  const z = zombies[0];
  s.addText('🧟 DEAL ZOMBIE À TRAITER', { x: 0.6, y: 1.05, w: 8.8, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color: C.dangerVal });
  s.addText(`${z.name} — ${fmtEUR(z.amount)} — ${ownerName(z.owner)}`, { x: 0.6, y: 1.35, w: 8.8, h: 0.3, fontFace: FONT, fontSize: 11.5, bold: true, color: C.navy });
  s.addText('Clôture dépassée depuis 14 jours, aucune note récente enregistrée, score 14/100. À requalifier ou clore en perdu cette semaine.', { x: 0.6, y: 1.65, w: 8.8, h: 0.4, fontFace: FONT, fontSize: 10, color: C.navy, valign: 'top' });

  s.addText('PIPELINE PARTENAIRE (exclu du forecast principal)', { x: 0.4, y: 2.35, w: 9.2, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  dash(s, 0.4, 2.68, 9.2, C.mauve);
  let y = 2.8;
  D.pipelinePartner.forEach((d) => {
    s.addText(`• ${d.name} — ${ownerName(d.owner)} — clôture prévue ${fmtDate(d.closedate)} — proba ${Math.round(d.proba * 100)}% — montant non renseigné dans HubSpot`, { x: 0.5, y, w: 8.9, h: 0.4, fontFace: FONT, fontSize: 10.5, color: C.grisTexte, valign: 'top' });
    y += 0.45;
  });
  s.addText('Ces deals relèvent du programme partenaire HubSpot et ne sont pas comptabilisés dans l\'objectif CA 730K€ ni dans le score de sentiment ci-dessus.', { x: 0.4, y: y + 0.15, w: 9.2, h: 0.4, fontFace: FONT, fontSize: 9.5, italic: true, color: C.grisTexte, valign: 'top' });
}

// ==================================================================
// SECTION — LEADS
// ==================================================================
section('Partie 4', 'Leads de la Semaine', `${D.leadsTotal} nouveaux contacts · ${D.leadsConnectes} connectés · ${D.leadsNonConnectes} à qualifier`);

{
  const s = contentHeader('Leads — Vue d\'ensemble', `${D.leadsTotal} nouveaux contacts créés cette semaine`);
  kpi(s, 0.4, 1.0, 2.95, 1.15, 'COMMERCIAL', `${D.leadsCommercial}`, { bg: C.infoBg, val: C.infoVal, fontSize: 26, sub: 'Offline (extension, BCC_to_CRM)' });
  kpi(s, 3.5, 1.0, 2.95, 1.15, 'MARKETING', `${D.leadsMarketing}`, { bg: C.attentionBg, val: C.attentionVal, fontSize: 26, sub: 'LinkedIn Ads, organic, direct' });
  kpi(s, 6.6, 1.0, 2.95, 1.15, 'CONNECTÉS', `${D.leadsConnectes}`, { bg: C.positifBg, val: C.positifVal, fontSize: 26, sub: `Sur ${D.leadsTotal} leads (${D.leadsNonConnectes} à qualifier)` });

  s.addText('MÉTHODE DE SEGMENTATION (rappel)', { x: 0.4, y: 2.35, w: 9.2, h: 0.3, fontFace: FONT, fontSize: 11.5, bold: true, color: C.navy });
  dash(s, 0.4, 2.68, 9.2, C.mauve);
  s.addText([
    { text: 'Commercial : ', options: { bold: true, color: C.infoVal, fontSize: 10.5 } },
    { text: 'source OFFLINE (extension navigateur, BCC vers le CRM, ou offline sans marqueur).\n', options: { color: C.navy, fontSize: 10.5 } },
    { text: 'Marketing : ', options: { bold: true, color: C.attentionVal, fontSize: 10.5 } },
    { text: 'LinkedIn Ads, recherche organique, trafic direct, email marketing.\n', options: { color: C.navy, fontSize: 10.5 } },
    { text: 'Connecté : ', options: { bold: true, color: C.positifVal, fontSize: 10.5 } },
    { text: 'owner assigné ET au moins un échange enregistré (note de contact).', options: { color: C.navy, fontSize: 10.5 } },
  ], { x: 0.4, y: 2.85, w: 9.2, h: 0.9, valign: 'top' });

  s.addText('Le score qualité/potentiel (0-100) présenté dans les slides suivantes est une estimation qualitative de l\'agent (poste, email, entreprise, canal, engagement) — il ne s\'agit pas d\'un champ HubSpot natif.', { x: 0.4, y: 3.85, w: 9.2, h: 0.5, fontFace: FONT, fontSize: 9.5, italic: true, color: C.grisTexte, valign: 'top' });
}

{
  const s = contentHeader('Leads non connectés', `${D.leadsNonConnectesDetail.length} leads à qualifier — score & angle marketing`);
  const headers = ['Contact', 'Entreprise', 'Source', 'Score', 'Angle marketing suggéré'];
  const rows = [headers.map((h) => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.navy }, fontSize: 9.5, align: 'center' } }))];
  D.leadsNonConnectesDetail.forEach((l) => {
    const scoreColor = l.score >= 45 ? C.attentionVal : C.dangerVal;
    const scoreBg = l.score >= 45 ? C.attentionBg : C.dangerBg;
    rows.push([
      { text: l.name, options: { fontSize: 9, bold: true, color: C.navy } },
      { text: l.company, options: { fontSize: 8.5, align: 'center', color: C.grisTexte } },
      { text: l.source, options: { fontSize: 8, align: 'center', color: C.grisTexte } },
      { text: String(l.score), options: { fontSize: 9.5, align: 'center', bold: true, color: scoreColor, fill: { color: scoreBg } } },
      { text: l.angle, options: { fontSize: 8.3, color: C.navy } },
    ]);
  });
  s.addTable(rows, { x: 0.4, y: 0.95, w: 9.2, colW: [1.5, 1.5, 1.35, 0.65, 4.2], fontFace: FONT, border: { type: 'solid', color: C.mauve, pt: 0.5 }, autoPage: false, rowH: 0.52 });
}

{
  const s = contentHeader('Leads connectés', `${D.leadsConnectesDetail.length} leads déjà en contact — score & statut`);
  const headers = ['Contact', 'Entreprise', 'Owner', 'Score', 'Statut'];
  const rows = [headers.map((h) => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.navy }, fontSize: 9.5, align: 'center' } }))];
  D.leadsConnectesDetail.forEach((l) => {
    const scoreColor = l.score >= 60 ? C.positifVal : l.score >= 40 ? C.infoVal : C.attentionVal;
    const scoreBg = l.score >= 60 ? C.positifBg : l.score >= 40 ? C.infoBg : C.attentionBg;
    rows.push([
      { text: l.name, options: { fontSize: 9.5, bold: true, color: C.navy } },
      { text: l.company, options: { fontSize: 9, align: 'center', color: C.grisTexte } },
      { text: ownerName(l.owner), options: { fontSize: 8.5, align: 'center', color: OWNER_COLOR[l.owner] } },
      { text: String(l.score), options: { fontSize: 9.5, align: 'center', bold: true, color: scoreColor, fill: { color: scoreBg } } },
      { text: l.statut, options: { fontSize: 8.7, color: C.navy } },
    ]);
  });
  s.addTable(rows, { x: 0.4, y: 0.92, w: 9.2, colW: [1.8, 2.0, 1.3, 0.7, 3.4], fontFace: FONT, border: { type: 'solid', color: C.mauve, pt: 0.5 }, autoPage: false, rowH: 0.30 });
}

// ==================================================================
// SECTION — COLD MAILING
// ==================================================================
section('Partie 5', 'Cold Mailing', 'État de la campagne');

{
  const s = contentHeader('Cold mailing', 'Statut de la semaine');
  s.addShape('roundRect', { x: 0.4, y: 1.1, w: 9.2, h: 1.4, rectRadius: 0.06, fill: { color: C.infoBg }, line: { type: 'none' } });
  s.addText('Aucune donnée disponible cette semaine', { x: 0.6, y: 1.25, w: 8.8, h: 0.35, fontFace: FONT, fontSize: 13, bold: true, color: C.infoVal });
  s.addText('La routine ne dispose pas encore d\'un connecteur dédié au cold mailing (pas de source HubSpot/outil externe interrogée cette semaine). Aucun état antérieur n\'est disponible dans l\'historique de la routine (premier run).', { x: 0.6, y: 1.6, w: 8.8, h: 0.8, fontFace: FONT, fontSize: 10.5, color: C.navy, valign: 'top' });
  s.addText('Action requise : Mathieu/Marc à solliciter pour transmettre le dernier statut connu (outil utilisé, volumes, taux de réponse) afin de l\'intégrer aux prochains runs.', { x: 0.4, y: 2.7, w: 9.2, h: 0.5, fontFace: FONT, fontSize: 11, italic: true, color: C.grisTexte, valign: 'top' });
}

// ==================================================================
// SECTION — PLAN D'ACTION
// ==================================================================
section('Partie 6', 'Plan d\'Action', 'Priorités Marc, Thomas & trajectoire H2');

{
  const s = contentHeader('Actions — Marc Noël', 'Priorités de la semaine');
  let y = 1.05;
  actionRow(s, y, '16292471', `Sécuriser "Visibilité AéroConcept" (${fmtEUR(3000)}, score 45, sans note depuis le 20/05) avant fin juillet.`); y += 0.62;
  actionRow(s, y, '16292471', `Relancer "Conseils Ads MN Photo Vidéo" (${fmtEUR(14070)}, proba 70%) pour caler la signature avant la clôture du 31/07.`); y += 0.62;
  actionRow(s, y, '16292471', 'Prioriser les leads commerciaux à fort potentiel connectés cette semaine : Hydro (Romain Desprez), Pierre Chavin (Stéphanie Giron), Mooood (Arnaud Sabben, Director — score 80).'); y += 0.7;
  actionRow(s, y, '16292471', `Capitaliser sur la dynamique de la semaine (${fmtEUR(caSemaine)} signés, 4/4 deals) pour pousser 1-2 signatures supplémentaires avant la coupure d'août.`); y += 0.62;
}

{
  const s = contentHeader('Actions — Thomas Labeyrie', 'Priorités de la semaine');
  let y = 1.05;
  actionRow(s, y, '19329620', 'Traiter en urgence le deal zombie "Muji" — Stratégie Emailing (15 000 €, 14 jours de retard, aucune note récente) : requalifier ou clore en perdu.', 'ZOMBIE'); y += 0.7;
  actionRow(s, y, '19329620', `Cadencer les points sur "Château de La Dauphine" (${fmtEUR(72000)}, plus gros deal du pipeline, clôture janvier 2027) pour anticiper le rythme de signature H2.`); y += 0.62;
  actionRow(s, y, '19329620', `Sécuriser "FICEP" (${fmtEUR(12000)}) avant le 23/07 et transformer "Inter Invest - Elvest" (${fmtEUR(1890)}, meilleur score du pipeline à 72/100).`); y += 0.62;
  actionRow(s, y, '19329620', 'Qualifier les leads marketing non connectés à profil B2B pertinent (Experts Gestion GCL, Marquage Unique) avant la fin de semaine.'); y += 0.62;
}

{
  const s = contentHeader('Plan H2', 'Trajectoire septembre-octobre');
  kpi(s, 0.4, 1.0, 4.5, 1.05, 'MONTANT À SIGNER SEPT-OCT — STANDARD', fmtEUR(gapRestant), { bg: C.infoBg, val: C.infoVal, fontSize: 20, sub: 'Suffit à couvrir CA (730K) et trésorerie (687K) si signé en septembre.' });
  kpi(s, 5.1, 1.0, 4.5, 1.05, 'MONTANT ÉQUIVALENT — J+30', fmtEUR(gapTresorerie / RATE.j30.sept), { bg: C.attentionBg, val: C.attentionVal, fontSize: 20, sub: `Nécessaire en J+30 (100% sept.) pour couvrir la trésorerie — soit ${fmtEUR(gapTresorerie / RATE.j30.sept - gapRestant)} de plus.` });

  s.addText('RECOMMANDATIONS', { x: 0.4, y: 2.25, w: 9.2, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  dash(s, 0.4, 2.58, 9.2, C.mauve);
  const recs = [
    'Prioriser la signature en septembre plutôt qu\'en octobre : écart de ~17K€ de trésorerie standard entre les deux mois sur le même montant de gap.',
    'Clarifier les conditions de paiement (à la signature vs J+30) dès la négociation commerciale — chaque client en J+30 alourdit le besoin de CA additionnel pour tenir la trésorerie.',
    `Deal prioritaire pour le closing sept-oct : "Château de La Dauphine" (${fmtEUR(72000)}) représente à lui seul plus de la moitié du gap restant.`,
    'Traiter le zombie Muji et qualifier les leads à fort potentiel (Hydro, Mooood) dès maintenant pour alimenter le pipeline de rentrée.',
  ];
  let y = 2.75;
  recs.forEach((r) => {
    s.addShape('rect', { x: 0.4, y: y + 0.06, w: 0.1, h: 0.1, fill: { color: C.rouge }, line: { type: 'none' } });
    s.addText(r, { x: 0.65, y: y - 0.02, w: 8.95, h: 0.5, fontFace: FONT, fontSize: 10.5, color: C.navy, valign: 'top' });
    y += 0.58;
  });
}

// ==================================================================
// CLOSING
// ==================================================================
{
  const s = newSlide();
  s.background = { color: C.navy };
  s.addShape('rect', { x: 0, y: 0, w: PW, h: 0.12, fill: { color: C.rouge }, line: { type: 'none' } });
  s.addShape('rect', { x: 0, y: PH - 0.12, w: PW, h: 0.12, fill: { color: C.corail }, line: { type: 'none' } });
  s.addText('L\'ACCROCHE DE LA SEMAINE', { x: 0.7, y: 1.5, w: 8.6, h: 0.35, fontFace: FONT, fontSize: 13, color: C.corail, bold: true, charSpacing: 2 });
  s.addText(`${fmtEUR(caSemaine)} signés cette semaine`, { x: 0.7, y: 1.95, w: 8.6, h: 0.65, fontFace: FONT, fontSize: 28, color: C.white, bold: true });
  s.addText('100% porté par Marc · 0 € perdu · 100% de transformation', { x: 0.7, y: 2.6, w: 8.6, h: 0.4, fontFace: FONT, fontSize: 14, color: C.mauve });
  dash(s, 0.7, 3.15, 3.2, C.rouge);
  s.addText(`L'agence est à ${(pctObjectif * 100).toFixed(1)}% de l'objectif annuel (730K€), avec ${fmtEUR(gapRestant)} restants à signer d'ici fin d'année.`, { x: 0.7, y: 3.35, w: 8.6, h: 0.6, fontFace: FONT, fontSize: 13.5, color: C.white, valign: 'top' });
  s.addText('Merci — bonne semaine à toute l\'équipe.', { x: 0.7, y: PH - 0.7, w: 8.6, h: 0.35, fontFace: FONT, fontSize: 11, color: C.grisTexte });
}

// ==================================================================
const outPath = path.join(__dirname, '..', 'output', `bilan-commercial-${D.runDate}.pptx`);
pptx.writeFile({ fileName: outPath }).then(() => {
  console.log('Written:', outPath);
});
