// Data snapshot for the week's bilan commercial run.
// window: 2026-07-06 -> 2026-07-13 (Monday-to-Monday), run date 2026-07-13.

module.exports = {
  runDate: '2026-07-13',
  windowStart: '2026-07-06',
  windowEnd: '2026-07-13',
  monthLabel: 'Juillet 2026',
  firstRun: true, // no prior /state snapshot found in repo -> no evolution history yet

  owners: {
    '16292471': 'Marc Noël',
    '19329620': 'Thomas Labeyrie',
  },

  objectifs: {
    caSigneAnnuel: 730000,
    tresorerieEncaissee: 687000,
  },

  wonDeals: [
    { id: '509448449219', name: "Provence d'Antan 6 mois août à janv 27", amount: 17514, closedate: '2026-07-08', owner: '16292471', offre: 'Ads' },
    { id: '504049928397', name: 'GEO Prévi Météo', amount: 6762, closedate: '2026-07-08', owner: '16292471', offre: 'SEO / GEO' },
    { id: '509472936133', name: 'Ateliers Raynaud : Strat + Acc 6 mois', amount: 22000, closedate: '2026-07-06', owner: '16292471', offre: 'SEO / GEO ; Ads' },
    { id: '502365729009', name: 'K-Stores : Acc global 6 mois', amount: 28000, closedate: '2026-07-06', owner: '16292471', offre: 'SEO / GEO ; Ads' },
  ],
  lostDeals: [],

  caYtdNet: 597650.84,
  caYtdExclusions: [
    { name: 'Test pour factu', amount: 1000, reason: 'nom "test"' },
    { name: 'Commission Hubspot T2 2026', amount: 2438.04, reason: 'commission partenaire' },
    { name: 'Hubspot Commisions T4 2025', amount: 3835.25, reason: 'commission partenaire' },
  ],

  // Pipeline ouvert (hors pipeline partenaire), avec score de sentiment calculé au 2026-07-13
  pipelineMain: [
    { name: 'Château de La Dauphine - Accompagnement SEO + Ads', amount: 72000, owner: '19329620', proba: 0.20, closedate: '2027-01-22', notesLastUpdated: '2026-07-09', stage: 'Prise de RDV', score: 68, tier: 'moyen' },
    { name: 'Match Event - Projet Suivi Hubspot et Marketing', amount: 40000, owner: '19329620', proba: 0.10, closedate: '2026-07-31', notesLastUpdated: '2026-07-10', stage: 'Proposition', score: 64, tier: 'moyen' },
    { name: 'Muji - Stratégie Emailing Automatisées et exécution', amount: 15000, owner: '19329620', proba: 0.10, closedate: '2026-06-29', notesLastUpdated: null, stage: 'Proposition', score: 14, tier: 'critique' },
    { name: 'Conseils Ads MN Photo Vidéo', amount: 14070, owner: '16292471', proba: 0.70, closedate: '2026-07-31', notesLastUpdated: '2026-06-11', stage: 'Négociation', score: 65, tier: 'moyen' },
    { name: 'FICEP - Ads Campaign', amount: 12000, owner: '19329620', proba: 0.20, closedate: '2026-07-23', notesLastUpdated: '2026-07-03', stage: 'Prise de RDV', score: 52, tier: 'moyen' },
    { name: 'Visibilité AéroConcept', amount: 3000, owner: '16292471', proba: 0.20, closedate: '2026-07-31', notesLastUpdated: '2026-05-20', stage: 'Prise de RDV', score: 45, tier: 'moyen' },
    { name: 'Tajan - Audit SEO avant refonte', amount: 3000, owner: '19329620', proba: 0.70, closedate: '2026-06-19', notesLastUpdated: '2026-06-29', stage: 'Négociation', score: 50, tier: 'moyen' },
    { name: 'Inter Invest - Elvest - Conseils Marketing Hubspot', amount: 1890, owner: '19329620', proba: 0.70, closedate: '2026-07-24', notesLastUpdated: '2026-06-29', stage: 'Négociation', score: 72, tier: 'bon' },
  ],
  pipelinePartner: [
    { name: 'CGP Hubspot Marketing Pro 5 Seats', owner: '19329620', closedate: '2026-09-24', proba: 0.30, stage: 'Solution Demo' },
    { name: 'Commerce Hub 8 personnes', owner: '19329620', closedate: '2026-09-24', proba: 0.20, stage: 'Discovery' },
  ],

  leadsTotal: 19,
  leadsCommercial: 8,
  leadsMarketing: 11,
  leadsConnectes: 12,
  leadsNonConnectes: 7,

  leadsNonConnectesDetail: [
    { name: 'Faridath Bello', company: 'ADELABS', role: 'Marketer', source: 'Organic Search (article GEO)', score: 40, angle: "A téléchargé un contenu GEO — recontacter avec un angle SEO/GEO pour petites structures." },
    { name: 'Asma Baccara', company: 'PHENIXCOM', role: 'Consultante marketing', source: 'Organic Search', score: 45, angle: 'Consultante en veille probable — angle prestation marketing B2B à tester.' },
    { name: 'Nadia Olivier', company: 'IUT Paul Sabatier', role: '—', source: 'LinkedIn Ads', score: 20, angle: 'Profil académique, email perso — faible potentiel, à qualifier avant relance.' },
    { name: 'Christophe Bappel', company: 'Experts Gestion GCL', role: '—', source: 'LinkedIn Ads', score: 50, angle: "Cabinet d'expertise-comptable — angle génération de leads pour cabinets de conseil." },
    { name: 'D. Maulandi', company: 'SOLIHA Hérault', role: '—', source: 'LinkedIn Ads', score: 35, angle: 'Acteur du logement social — angle communication institutionnelle plutôt que perf Ads.' },
    { name: 'Laïla Chauveau', company: 'Marquage Unique', role: '—', source: 'LinkedIn Ads', score: 45, angle: 'PME de signalétique — angle génération de leads locaux / visibilité Google.' },
    { name: 'GIM (gimhf@gimrp.org)', company: 'Groupe des Industries Métallurgiques', role: '—', source: 'LinkedIn Ads', score: 40, angle: 'Boîte mail générique de fédération pro — qualifier avant d’investir du temps commercial.' },
  ],

  leadsConnectesDetail: [
    { name: 'Axel Courty', company: 'INSEEC France', owner: '19329620', score: 55, statut: 'Connecté — 3 échanges' },
    { name: 'Stéphane Charles', company: 'TOA Electronics Europe', owner: '16292471', score: 55, statut: 'Connecté — 1 échange' },
    { name: 'Romain Desprez', company: 'Hydro', owner: '16292471', score: 75, statut: 'Connecté — 2 échanges, gros compte' },
    { name: 'Stéphanie Giron', company: 'Pierre Chavin', owner: '16292471', score: 65, statut: 'Connecté — 2 échanges' },
    { name: 'Charlène Gruson', company: "D'âme de Coeur", owner: '19329620', score: 55, statut: 'Connecté — ressource téléchargée, 7 notes' },
    { name: 'Anne-lise Houga', company: 'FAYE SAS', owner: '19329620', score: 50, statut: 'Connecté — 1 échange' },
    { name: 'Mooood (hello@)', company: 'Mooood', owner: '16292471', score: 60, statut: 'Connecté — 5 échanges' },
    { name: 'Aurélien Roux', company: '—', owner: '16292471', score: 30, statut: 'Connecté — 1 échange' },
    { name: 'Beekom (contact@)', company: 'Beekom', owner: '16292471', score: 45, statut: 'Connecté — 1 échange' },
    { name: 'Valentine Djidji', company: 'Sunna Design', owner: '16292471', score: 55, statut: 'Connecté — 2 échanges' },
    { name: 'Arnaud Sabben', company: 'Mooood', owner: '16292471', score: 80, statut: 'Connecté — Director, 4 échanges' },
    { name: 'Maher Naanaa', company: '—', owner: '19329620', score: 25, statut: 'Connecté — 2 échanges' },
  ],
};
