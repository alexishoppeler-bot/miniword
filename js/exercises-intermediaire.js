/* ================= EXERCICES - NIVEAU INTERMEDIAIRE ================= */
const EXERCISES_INTERMEDIAIRE = [
  {
    name:'La recette des crêpes',
    text:`La recette des crêpes

Une recette facile et délicieuse pour 4 personnes.

Ingrédients :
250 g de farine
4 œufs
50 cl de lait
1 pincée de sel

Préparation :
Mélanger la farine et les œufs
Ajouter le lait petit à petit
Laisser reposer la pâte une heure
Cuire les crêpes dans une poêle chaude

Astuce : ajoutez un peu de sucre vanillé pour plus de goût.

Temps de préparation :

Bon appétit !`,
    consignes:[
      { num:1, txt:'Titre en <b>gras</b> et <b>centré</b>', hint:'Sélection → <b>G</b>, puis ≡.', test:()=> hasFormatted('La recette des crêpes',['B','STRONG']) && hasAlign('La recette des crêpes','center'), targets:['#btnBold','#btnAlignCenter'] },
      { num:2, txt:'Sous-titre en <i>italique</i>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('recette facile',['I','EM']), targets:['#btnItalic'] },
      { num:3, txt:'Ingrédients en <b>liste à puces</b> (4)', hint:'Sélectionnez les 4 ingrédients puis •≡.', test:listAfterTextTest('Ingrédients', 'ul', 4), targets:['#btnBulletList'] },
      { num:4, txt:'Préparation en <b>liste numérotée</b> (4 étapes)', hint:'Sélectionnez les 4 étapes puis 1≡.', test:listAfterTextTest('Préparation', 'ol', 4), targets:['#btnNumberList'] },
      { num:5, txt:'<u>Souligner</u> « Laisser reposer la pâte une heure »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('Laisser reposer',['U']), targets:['#btnUnderline'] },
      { num:6, txt:'<b>Surligner</b> l\'astuce', hint:H.select+'cliquez sur le 2e carré de couleur.', test:highlightTest('sucre vanillé'), targets:['#highlightColorButton'] },
      { num:8, txt:'« Bon appétit ! » en <b>gras</b> et <b>centré</b>', hint:'Sélection → <b>G</b>, puis ≡.', test:()=> hasFormatted('Bon appétit',['B','STRONG']) && hasAlign('Bon appétit','center'), targets:['#btnBold','#btnAlignCenter'] },
    ],
    model:`<p style="text-align:center"><b>La recette des crêpes</b></p><p><i>Une recette facile et délicieuse pour 4 personnes.</i></p><p>Ingrédients :</p><ul><li>250 g de farine</li><li>4 œufs</li><li>50 cl de lait</li><li>1 pincée de sel</li></ul><p>Préparation :</p><ol><li>Mélanger la farine et les œufs</li><li>Ajouter le lait petit à petit</li><li><u>Laisser reposer la pâte une heure</u></li><li>Cuire les crêpes dans une poêle chaude</li></ol><p><span style="background-color:yellow">Astuce : ajoutez un peu de sucre vanillé pour plus de goût.</span></p><p>Temps de préparation : environ 10 minutes pour la pâte.</p><p style="text-align:center"><b>Bon appétit !</b></p>`
  },
  {
    name:'Le club de lecture',
    text:`Club de lecture du lycée

Le club de lecture se réunit chaque jeudi à 17 heures en salle B12.

Le prochain livre étudié est "Le Petit Prince". Merci d'apporter votre exemplaire jeudi.

Contact : Mme Rossi, salle B12.

Rappel pour la sortie de fin d'année :`,
    consignes:[
      { num:1, txt:'Mettre « Le Petit Prince » en <b>gras</b> et en <span style="color:red">rouge</span>', hint:H.select+'cliquez sur <b>G</b> puis choisissez le rouge.', test:colorTest('Petit Prince',true), targets:['#btnBold','#textColorButton'] },
      { num:2, txt:'<b>Rechercher/Remplacer</b> : remplacez toutes les occurrences de « jeudi » par « mardi » (le club a changé de jour)', hint:'Ouvrez Rechercher (icône 🔍 ou Ctrl+H), tapez « jeudi » dans Rechercher et « mardi » dans Remplacer par, puis cliquez sur « Remplacer tout ».', test:()=> !editor.textContent.includes('jeudi') && (editor.textContent.match(/mardi/g)||[]).length >= 2, targets:['.tb-search'] },
      { num:3, txt:'<b>Copier/Coller</b> : copiez la ligne « Contact : Mme Rossi, salle B12. » et collez-la après « Rappel pour la sortie de fin d\'année : »', hint:'Sélectionnez toute la ligne de contact → Copier (Ctrl+C) → cliquez après « Rappel… » → Coller (Ctrl+V).', test:()=> (editor.textContent.split('Mme Rossi').length - 1) >= 2, targets:['button[onclick="docCopy()"]','button[onclick="pasteFromClipboard()"]'] },
      { num:4, txt:'<b>Reproduire la mise en forme</b> : copiez la mise en forme de « Le Petit Prince » et appliquez-la au titre « Club de lecture du lycée »', hint:'Sélectionnez « Le Petit Prince » → cliquez sur le pinceau 🖌 (Reproduire la mise en forme) → sélectionnez le titre.', test:colorTest('Club de lecture du lycée',true), targets:['#painterBtn'] },
      { num:5, txt:'🔁 <i>Entraînement libre (non noté)</i> : faites une petite erreur de frappe puis annulez-la avec <b>Ctrl+Z</b>, puis rétablissez-la avec <b>Ctrl+Y</b>', hint:'Annuler/Rétablir ne laisse aucune trace distincte dans le document final — cette étape ne peut donc pas être vérifiée automatiquement. Entraînez-vous : elle est validée pour ne pas vous bloquer.', test:()=>true /* Annuler/Rétablir ne modifie pas durablement le DOM : aucune trace vérifiable ne distingue un document où Ctrl+Z/Ctrl+Y a été utilisé d'un document jamais touché. Étape pratique volontairement non notée (voir consigne et indice). */, targets:['button[onclick="cmd(\'undo\')"]','button[onclick="cmd(\'redo\')"]'] },
    ],
    model:`<p><b><span style="color:red">Club de lecture du lycée</span></b></p><p>Le club de lecture se réunit chaque mardi à 17 heures en salle B12.</p><p>Le prochain livre étudié est "<b><span style="color:red">Le Petit Prince</span></b>". Merci d'apporter votre exemplaire mardi.</p><p>Contact : Mme Rossi, salle B12.</p><p>Rappel pour la sortie de fin d'année :</p><p>Contact : Mme Rossi, salle B12.</p>`
  },
  {
    name:'L\'affiche de la fête de l\'école',
    text:`Grande fête de l'école

Samedi 27 juin 2026 - de 14h à 18h

Au programme :
Spectacle des élèves
Stands de jeux
Tombola
Buvette et gâteaux

Entrée gratuite !

Venez nombreux !

Horaires des spectacles :

L'équipe enseignante`,
    consignes:[
      { num:1, txt:'Titre en <b>gras</b> et <b>centré</b>', hint:'Sélection → <b>G</b>, puis ≡.', test:()=> hasFormatted('Grande fête',['B','STRONG']) && hasAlign('Grande fête','center'), targets:['#btnBold','#btnAlignCenter'] },
      { num:2, txt:'Date <b>centrée</b> et <u>soulignée</u>', hint:'Sélection → <u>S</u>, puis ≡.', test:()=> hasAlign('Samedi 27','center') && hasFormatted('Samedi 27',['U']), targets:['#btnAlignCenter','#btnUnderline'] },
      { num:3, txt:'Le programme en <b>liste à puces</b> (4 lignes)', hint:'Sélectionnez les 4 lignes puis •≡.', test:listAfterTextTest('Au programme', 'ul', 4), targets:['#btnBulletList'] },
      { num:4, txt:'« Entrée gratuite ! » en <b>gras</b> <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('Entrée gratuite',true), targets:['#btnBold','#textColorButton'] },
      { num:5, txt:'<b>Centrer</b> « Entrée gratuite ! »', hint:'Cliquez dans la ligne puis ≡.', test:alignTest('Entrée gratuite','center'), targets:['#btnAlignCenter'] },
      { num:6, txt:'« Venez nombreux ! » en <i>italique</i>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('Venez nombreux',['I','EM']), targets:['#btnItalic'] },
      { num:8, txt:'Signature <b>alignée à droite</b>', hint:'Cliquez dans « L\'équipe enseignante » puis sur ⇥.', test:alignTest('équipe enseignante','right'), targets:['#btnAlignRight'] },
      { num:9, txt:'C\'est une affiche : mettre la page en <b>orientation Paysage</b>', hint:'Onglet Mise en page → Paysage.', test:()=> orientationLabel === 'Paysage', targets:['button[onclick="setOrientation(\'paysage\')"]'] },
    ],
    model:`<p style="text-align:center"><b>Grande fête de l'école</b></p><p style="text-align:center"><u>Samedi 27 juin 2026 - de 14h à 18h</u></p><p>Au programme :</p><ul><li>Spectacle des élèves</li><li>Stands de jeux</li><li>Tombola</li><li>Buvette et gâteaux</li></ul><p style="text-align:center"><b><span style="color:red">Entrée gratuite !</span></b></p><p><i>Venez nombreux !</i></p><p>Horaires des spectacles :</p><p>14h30 - Chorale<br>16h00 - Danse</p><p style="text-align:right">L'équipe enseignante</p>`
  },
  {
    name:'La lettre de motivation',
    text:`Candidature au poste d'assistant administratif

Madame, Monsieur,

Je me permets de vous adresser ma candidature pour le poste d'assistant administratif au sein de votre entreprise. Fort de trois ans d'expérience dans le domaine, je suis convaincu de pouvoir apporter une réelle valeur ajoutée à votre équipe.

Mes principales compétences sont les suivantes :
Maîtrise des outils bureautiques
Gestion d'agenda et organisation de réunions
Rédaction de courriers professionnels
Accueil téléphonique et physique

Dans mon poste précédent, j'ai contribué à améliorer l'efficacité du service de 40% grâce à la mise en place de nouvelles procédures.

Mon expérience professionnelle :

Je reste à votre disposition pour un entretien à votre convenance.

Jean Dupont`,
    consignes:[
      { num:1, txt:'Mettre le <b>titre en gras</b>', hint:H.select+'cliquez sur <b>G</b>.', test:fmtTest('Candidature',['B','STRONG']), targets:['#btnBold'] },
      { num:2, txt:'Mettre <i>« Madame, Monsieur »</i> en <b>italique</b>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('Madame, Monsieur',['I','EM']), targets:['#btnItalic'] },
      { num:3, txt:'<u>Souligner</u> « trois ans d\'expérience »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('trois ans',['U']), targets:['#btnUnderline'] },
      { num:4, txt:'<b>Centrer</b> le titre', hint:'Cliquez dans le titre puis sur ≡.', test:alignTest('Candidature','center'), targets:['#btnAlignCenter'] },
      { num:5, txt:'Transformer les 4 compétences en <b>liste à puces</b>', hint:'Sélectionnez les 4 lignes puis cliquez sur •≡.', test:listAfterTextTest('Mes principales compétences', 'ul', 4), targets:['#btnBulletList'] },
      { num:6, txt:'Mettre « 40% » en <b>gras</b> et <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('40%',true), targets:['#btnBold','#textColorButton'] },
      { num:7, txt:'Aligner la <b>signature à droite</b>', hint:'Cliquez dans « Jean Dupont » puis sur ⇥.', test:alignTest('Jean Dupont','right'), targets:['#btnAlignRight'] },
      { num:9, txt:'<b>Justifier</b> le premier paragraphe', hint:'Cliquez dans le paragraphe « Je me permets… » puis sur ☰☰ (Justifier).', test:alignTest('réelle valeur ajoutée','justify'), targets:['#btnAlignJustify'] },
    ],
    model:`<p style="text-align:center"><b>Candidature au poste d'assistant administratif</b></p><p><i>Madame, Monsieur,</i></p><p style="text-align:justify">Je me permets de vous adresser ma candidature pour le poste d'assistant administratif au sein de votre entreprise. Fort de <u>trois ans d'expérience</u> dans le domaine, je suis convaincu de pouvoir apporter une réelle valeur ajoutée à votre équipe.</p><p>Mes principales compétences sont les suivantes :</p><ul><li>Maîtrise des outils bureautiques</li><li>Gestion d'agenda et organisation de réunions</li><li>Rédaction de courriers professionnels</li><li>Accueil téléphonique et physique</li></ul><p>Dans mon poste précédent, j'ai contribué à améliorer l'efficacité du service de <b><span style="color:red">40%</span></b> grâce à la mise en place de nouvelles procédures.</p><p>Mon expérience professionnelle : Assistant administratif de 2022 à 2025.</p><p>Je reste à votre disposition pour un entretien à votre convenance.</p><p style="text-align:right">Jean Dupont</p>`
  },
  {
    name:'Le programme du club de sport',
    text:`Club Sportif des Jeunes

Programme de la saison 2026-2027

Le club sportif propose des activités variées pour tous les âges. Les entraînements ont lieu chaque semaine et sont encadrés par des moniteurs diplômés. Une assurance est obligatoire pour participer.

Les activités proposées :
Football
Basketball
Natation
Athlétisme

Étapes pour s'inscrire :
Remplir le formulaire d'inscription
Fournir un certificat médical
Payer la cotisation annuelle

La cotisation est de 120 francs pour l'année.

Horaires des entraînements :

Pour toute question, contactez le secrétariat.`,
    consignes:[
      { num:1, txt:'Titre en <b>gras</b> et <b>centré</b>', hint:'Sélection → <b>G</b>, puis ≡.', test:()=> hasFormatted('Club Sportif',['B','STRONG']) && hasAlign('Club Sportif','center'), targets:['#btnBold','#btnAlignCenter'] },
      { num:2, txt:'Mettre le titre en police <b>Arial</b>', hint:H.select+'choisissez « Arial » dans la liste des polices (groupe Police).', test:fontTest('Club Sportif','Arial'), targets:['#fontNameSelect'] },
      { num:3, txt:'Agrandir le titre : taille <b>18 au minimum</b>', hint:H.select+'choisissez 18 (ou plus) dans la taille de police.', test:sizeAtLeastTest('Club Sportif', 23), targets:['#fontSizeSelect'] },
      { num:4, txt:'Sous-titre en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('Programme de la saison',['I','EM']) && hasAlign('Programme de la saison','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:5, txt:'<b>Justifier</b> le paragraphe de présentation', hint:'Cliquez dans le paragraphe puis sur ☰☰ (Justifier).', test:alignTest('moniteurs diplômés','justify'), targets:['#btnAlignJustify'] },
      { num:6, txt:'Appliquer un <b>interligne de 1,5</b> au paragraphe de présentation', hint:'Cliquez dans le paragraphe puis ouvrez le menu ⇅ (groupe Paragraphe) → 1,5.', test:lineSpacingTest('moniteurs diplômés','1.5'), targets:['select[onchange="setLineHeight(this)"]'] },
      { num:7, txt:'Les activités en <b>liste à puces</b> (4)', hint:'Sélectionnez les 4 lignes puis •≡.', test:listAfterTextTest('Les activités proposées','ul',4), targets:['#btnBulletList'] },
      { num:8, txt:'Les étapes d\'inscription en <b>liste numérotée</b> (3)', hint:'Sélectionnez les 3 lignes puis 1≡.', test:listAfterTextTest('inscrire','ol',3), targets:['#btnNumberList'] },
      { num:9, txt:'« 120 francs » en <b>gras</b> <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('120 francs',true), targets:['#btnBold','#textColorButton'] },
      { num:11, txt:'<b>Surligner</b> « contactez le secrétariat »', hint:H.select+'utilisez le surligneur.', test:highlightTest('contactez le secrétariat'), targets:['#highlightColorButton'] },
    ],
    model:`<p style="text-align:center"><span style="font-family:Arial;font-size:18pt"><b>Club Sportif des Jeunes</b></span></p><p style="text-align:center"><i>Programme de la saison 2026-2027</i></p><p style="text-align:justify;line-height:1.5">Le club sportif propose des activités variées pour tous les âges. Les entraînements ont lieu chaque semaine et sont encadrés par des moniteurs diplômés. Une assurance est obligatoire pour participer.</p><p>Les activités proposées :</p><ul><li>Football</li><li>Basketball</li><li>Natation</li><li>Athlétisme</li></ul><p>Étapes pour s'inscrire :</p><ol><li>Remplir le formulaire d'inscription</li><li>Fournir un certificat médical</li><li>Payer la cotisation annuelle</li></ol><p>La cotisation est de <b><span style="color:red">120 francs</span></b> pour l'année.</p><p>Horaires des entraînements :</p><p>Lundi 17h00 - Football<br>Mercredi 14h00 - Natation<br>Vendredi 17h30 - Basketball</p><p>Pour toute question, <span style="background-color:yellow">contactez le secrétariat</span>.</p>`
  },
  {
    name:'Le menu du restaurant',
    text:`Restaurant Au Bon Goût
Menu du jour

Appetizers
Soupe à l'oignon gratinée
Salade mixte maison

Main Courses
Steak frites
Poulet rôti aux herbes
Pâtes Carbonara

Desserts
Tarte aux pommes
Glace vanille
Fromage blanc

Boissons
Eau minérale
Vins rouges et blancs
Café

Nos spécialités :
Nous utilisons exclusivement des produits frais et locaux.

Prix du menu complet : 25 euros.

Réservations : 03 25 45 67 89`,
    consignes:[
      { num:1, txt:'Titre en style <b>« Titre 1 »</b>, <b>centré</b>, et en <span style="color:red">rouge</span>', hint:'Cliquez dans le titre → Styles → Titre 1 → ≡ → A rouge.', test:()=> h1Test('Restaurant')() && hasAlign('Restaurant','center') && checkColor('Restaurant',false), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#textColorButton'] },
      { num:2, txt:'« Menu du jour » en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i> → ≡.', test:()=> hasFormatted('Menu du jour',['I','EM']) && hasAlign('Menu du jour','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'Tous les titres de section (Appetizers, Main Courses, etc.) en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 2.', test:()=> h2Test('Appetizers')() && h2Test('Main Courses')() && h2Test('Desserts')() && h2Test('Boissons')(), targets:['.style-card[data-block="h2"]'] },
      { num:4, txt:'Les plats (Soupe, Steak, etc.) en <b>liste à puces</b> dans chaque section', hint:'Sélectionnez les 3 lignes de chaque section → •≡.', test:()=> { const ul = [...editor.querySelectorAll('ul')]; return ul.length >= 4 && ul.every(l => l.querySelectorAll('li').length >= 2); }, targets:['#btnBulletList'] },
      { num:5, txt:'« Nos spécialités » en style <b>« Titre 2 »</b>', hint:'Cliquez → Styles → Titre 2.', test:h2Test('spécialités'), targets:['.style-card[data-block="h2"]'] },
      { num:6, txt:'Le texte « Nous utilisons exclusivement des produits frais et locaux » en <i>italique</i>', hint:'Sélection → <i>I</i>.', test:fmtTest('produits frais',['I','EM']), targets:['#btnItalic'] },
      { num:7, txt:'« 25 euros » en <b>gras</b> et <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('25 euros',true), targets:['#btnBold','#textColorButton'] },
      { num:8, txt:'<b>Surligner</b> le numéro de téléphone', hint:'Sélection → surligneur jaune.', test:highlightTest('03 25'), targets:['#highlightColorButton'] },
      { num:9, txt:'Appliquer un <b>interligne de 1,5</b> aux sections « Appetizers » et « Main Courses »', hint:'Sélectionnez les 2 listes → menu ⇅ → 1,5.', test:()=> { const items = editor.querySelectorAll('li'); return [...items].slice(0,5).some(el => { let p = el.closest('ul,ol'); while(p) { if(p.style && p.style.lineHeight === '1.5') return true; p = p.parentElement; } return false; }); }, targets:['select[onchange="setLineHeight(this)"]'] },
    ],
    model:`<h1 style="text-align:center"><span style="color:red">Restaurant Au Bon Goût</span></h1><p style="text-align:center"><i>Menu du jour</i></p><h2>Appetizers</h2><ul style="line-height:1.5"><li>Soupe à l'oignon gratinée</li><li>Salade mixte maison</li></ul><h2 style="line-height:1.5">Main Courses</h2><ul><li>Steak frites</li><li>Poulet rôti aux herbes</li><li>Pâtes Carbonara</li></ul><h2>Desserts</h2><ul><li>Tarte aux pommes</li><li>Glace vanille</li><li>Fromage blanc</li></ul><h2>Boissons</h2><ul><li>Eau minérale</li><li>Vins rouges et blancs</li><li>Café</li></ul><hr><h2>Nos spécialités :</h2><p><i>Nous utilisons exclusivement des produits frais et locaux.</i></p><p>Prix du menu complet : <b><span style="color:red">25 euros</span></b>.</p><p>Réservations : <span style="background-color:yellow">03 25 45 67 89</span></p>`
  },
  {
    name:'L\'article de blog',
    text:`5 conseils pour bien apprendre

Introduction

Apprendre efficacement est une compétence clé dans notre époque. Que vous soyez étudiant ou professionnel, ces cinq conseils vous aideront à progresser.

Conseil 1 : Créer un environnement favorable

Un lieu de travail sans distractions est essentiel. Organisez votre espace de manière à minimiser les interruptions et à favoriser la concentration.

Conseil 2 : Diviser les apprentissages

Les sessions courtes sont plus efficaces que les sessions longues. Étudiez par blocs de 25 minutes avec des pauses de 5 minutes.

Conseil 3 : Utiliser différentes méthodes

Combinez la lecture, l'écriture et les discussions. Les différentes approches renforcent la mémorisation.

Conseil 4 : Pratiquer régulièrement

La répétition est la clé du succès. Révisez régulièrement vos notes et pratiquez des exercices.

Conseil 5 : S'auto-évaluer

Testez votre compréhension avec des quiz ou des exercices pratiques. Cela vous aide à identifier vos points faibles.

Conclusion

En appliquant ces cinq conseils, vous améliorerez considérablement votre apprentissage. Commencez dès maintenant !

Auteur : Bureau de la Pédagogie`,
    consignes:[
      { num:1, txt:'Titre principal en style <b>« Titre 1 »</b>, <b>gras</b>, <b>centré</b>', hint:'Cliquez → Styles → Titre 1 → <b>G</b> → ≡.', test:()=> h1Test('5 conseils')() && hasAlign('5 conseils','center'), targets:['.style-card[data-block="h1"]','#btnBold','#btnAlignCenter'] },
      { num:2, txt:'« Introduction », « Conclusion » en style <b>« Titre 2 »</b>', hint:'Cliquez → Styles → Titre 2.', test:()=> h2Test('Introduction')() && h2Test('Conclusion')(), targets:['.style-card[data-block="h2"]'] },
      { num:3, txt:'Les titres des 5 conseils (Conseil 1, 2, 3, 4, 5) en style <b>« Titre 3 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 3.', test:()=> { const titles = ['Conseil 1', 'Conseil 2', 'Conseil 3', 'Conseil 4', 'Conseil 5']; const h3s = [...editor.querySelectorAll('h3')]; return titles.every(t => h3s.some(h => h.textContent.includes(t))); }, targets:['.style-card[data-block="h3"]'] },
      { num:4, txt:'<u>Souligner</u> « 25 minutes » et « 5 minutes »', hint:'Sélection → <u>S</u>.', test:fmtTest('25 minutes',['U']), targets:['#btnUnderline'] },
      { num:5, txt:'<b>Surligner</b> « La répétition est la clé du succès »', hint:'Sélection → surligneur.', test:highlightTest('répétition est la clé'), targets:['#highlightColorButton'] },
      { num:6, txt:'« Auteur » en <i>italique</i>', hint:'Sélection → <i>I</i>.', test:fmtTest('Auteur',['I','EM']), targets:['#btnItalic'] },
      { num:7, txt:'Justifier le paragraphe d\'introduction', hint:'Cliquez → ☰☰.', test:alignTest('efficacement','justify'), targets:['#btnAlignJustify'] },
      { num:9, txt:'Mettre « Auteur : » en <b>gras</b>', hint:'Sélection → <b>G</b>.', test:fmtTest('Auteur :',['B','STRONG']), targets:['#btnBold'] },
      { num:10, txt:'Ajouter un <b>interligne 1,5</b> aux 5 conseils', hint:'Sélectionnez chaque bloc → menu ⇅ → 1,5.', test:()=> { let blocks = editor.querySelectorAll('p'); return [...blocks].filter(p => p.textContent.includes('essentiel') || p.textContent.includes('efficace') || p.textContent.includes('renforcent')).some(p => p.style.lineHeight === '1.5'); }, targets:['select[onchange="setLineHeight(this)"]'] },
    ],
    model:`<h1 style="text-align:center"><b>5 conseils pour bien apprendre</b></h1><h2>Introduction</h2><p style="text-align:justify">Apprendre efficacement est une compétence clé dans notre époque. Que vous soyez étudiant ou professionnel, ces cinq conseils vous aideront à progresser.</p><h3>Conseil 1 : Créer un environnement favorable</h3><p style="line-height:1.5">Un lieu de travail sans distractions est essentiel. Organisez votre espace de manière à minimiser les interruptions et à favoriser la concentration.</p><h3>Conseil 2 : Diviser les apprentissages</h3><p style="line-height:1.5">Les sessions courtes sont plus efficaces que les sessions longues. Étudiez par blocs de <u>25 minutes</u> avec des pauses de <u>5 minutes</u>.</p><h3>Conseil 3 : Utiliser différentes méthodes</h3><p style="line-height:1.5">Combinez la lecture, l'écriture et les discussions. Les différentes approches renforcent la mémorisation.</p><h3>Conseil 4 : Pratiquer régulièrement</h3><p style="line-height:1.5"><span style="background-color:yellow">La répétition est la clé du succès.</span> Révisez régulièrement vos notes et pratiquez des exercices.</p><h3>Conseil 5 : S'auto-évaluer</h3><p style="line-height:1.5">Testez votre compréhension avec des quiz ou des exercices pratiques. Cela vous aide à identifier vos points faibles.</p><hr><h2>Conclusion</h2><p>En appliquant ces cinq conseils, vous améliorerez considérablement votre apprentissage. Commencez dès maintenant !</p><p><b><i>Auteur :</i></b> Bureau de la Pédagogie</p>`
  },
  {
    name:'L\'email professionnel',
    text:`À : equipe-marketing@entreprise.fr
De : Claire Fontaine
Date : 14 juillet 2026
Objet : Lancement de la campagne d'été

Bonjour à toutes et à tous,

Je vous écris pour vous informer du lancement de notre campagne marketing d'été, qui débutera officiellement la semaine prochaine.

Voici les points essentiels à retenir :

Merci de valider vos contenus respectifs avant le 20 juillet, faute de quoi la publication sera reportée.

Je compte sur l'implication de chacun pour faire de cette campagne un succès.

N'hésitez pas à me contacter pour toute question.

Cordialement,
Claire Fontaine
Responsable Marketing`,
    consignes:[
      { num:1, txt:'Mettre le nom de l\'expéditrice « Claire Fontaine » (ligne « De : ») en <b>gras</b>', hint:H.select+'sélectionnez « Claire Fontaine » après « De : » puis cliquez sur <b>G</b>.', test:fmtTest('Claire Fontaine',['B','STRONG']), targets:['#btnBold'] },
      { num:2, txt:'<b>Aligner à droite</b> la ligne de la date', hint:'Cliquez dans la ligne « Date : 14 juillet 2026 » puis sur ⇥.', test:alignTest('14 juillet 2026','right'), targets:['#btnAlignRight'] },
      { num:3, txt:'Mettre l\'objet du mail en <i>italique</i>', hint:H.select+'sélectionnez la ligne « Objet : Lancement... » puis cliquez sur <i>I</i>.', test:fmtTest('Lancement de la campagne',['I','EM']), targets:['#btnItalic'] },
      { num:4, txt:'<u>Souligner</u> la date limite « 20 juillet »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('20 juillet',['U']), targets:['#btnUnderline'] },
      { num:5, txt:'Mettre « Merci de valider vos contenus respectifs » en <b>gras</b> et <span style="color:red">rouge</span> (appel à l\'action)', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('Merci de valider',true), targets:['#btnBold','#textColorButton'] },
      { num:6, txt:'Transformer les points essentiels en <b>liste à puces</b> (au moins 3 lignes)', hint:'Ajoutez 3 lignes après « Voici les points essentiels à retenir : » puis sélectionnez-les et cliquez sur •≡.', test:()=> { const list = firstElementAfterText('points essentiels à retenir','ul'); return !!(list && list.querySelectorAll('li').length >= 3); }, targets:['#btnBulletList'] },
      { num:7, txt:'Mettre le bloc de signature (« Cordialement, » à « Responsable Marketing ») en <i>italique</i>, format distinct', hint:H.select+'les 3 lignes de signature → <i>I</i>.', test:fmtTest('Responsable Marketing',['I','EM']), targets:['#btnItalic'] },
      { num:8, txt:'<b>Surligner</b> l\'adresse « equipe-marketing@entreprise.fr »', hint:H.select+'utilisez le surligneur.', test:highlightTest('equipe-marketing@entreprise.fr'), targets:['#highlightColorButton'] },
    ],
    model:`<p>À : <span style="background-color:yellow">equipe-marketing@entreprise.fr</span><br>De : <b>Claire Fontaine</b><br><span style="text-align:right;display:block">Date : 14 juillet 2026</span><br>Objet : <i>Lancement de la campagne d'été</i></p><p style="text-align:right">Date : 14 juillet 2026</p><p>Bonjour à toutes et à tous,</p><p>Je vous écris pour vous informer du lancement de notre campagne marketing d'été, qui débutera officiellement la semaine prochaine.</p><p>Voici les points essentiels à retenir :</p><ul><li>Validation des visuels avant le <u>20 juillet</u></li><li>Publication programmée sur les réseaux sociaux</li><li>Suivi des performances chaque semaine</li></ul><p><b><span style="color:red">Merci de valider vos contenus respectifs</span></b> avant le <u>20 juillet</u>, faute de quoi la publication sera reportée.</p><p>Je compte sur l'implication de chacun pour faire de cette campagne un succès.</p><p>N'hésitez pas à me contacter pour toute question.</p><p><i>Cordialement,<br>Claire Fontaine<br>Responsable Marketing</i></p>`
  },
  {
    name:'L\'itinéraire de voyage',
    text:`Itinéraire de voyage - Barcelone

Séjour du 4 au 7 août 2026

Jour 1 - Arrivée
9h00 : Arrivée à l'aéroport de Barcelone
11h00 : Installation à l'hôtel
15h00 : Visite de la Sagrada Familia
19h00 : Temps libre

Jour 2 - Le centre historique
9h00 : Visite du Quartier Gothique
13h00 : Déjeuner sur les Ramblas
16h00 : Musée Picasso
20h00 : Dîner de spécialités catalanes

Jour 3 - Parc Güell et plage
10h00 : Parc Güell
14h00 : Après-midi libre à la plage de la Barceloneta
20h00 : Spectacle de flamenco

Jour 4 - Départ
10h00 : Derniers achats souvenirs
13h00 : Départ pour l'aéroport

Points d'attention : prévoir des chaussures confortables pour les visites à pied.`,
    consignes:[
      { num:1, txt:'Titre en <b>gras</b> et <b>centré</b>', hint:'Sélection → <b>G</b>, puis ≡.', test:()=> hasFormatted('Itinéraire de voyage',['B','STRONG']) && hasAlign('Itinéraire de voyage','center'), targets:['#btnBold','#btnAlignCenter'] },
      { num:2, txt:'Sous-titre des dates en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('Séjour du 4 au 7 août',['I','EM']) && hasAlign('Séjour du 4 au 7 août','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'Les 4 titres de jour (« Jour 1 - Arrivée », « Jour 2 - Le centre historique », etc.) en <b>gras</b>', hint:'Sélectionnez chaque titre de jour puis <b>G</b>.', test:()=> fmtTest('Jour 1',['B','STRONG'])() && fmtTest('Jour 2',['B','STRONG'])(), targets:['#btnBold'] },
      { num:4, txt:'Les activités du Jour 1 en <b>liste à puces</b> (4 lignes)', hint:'Sélectionnez les 4 lignes du Jour 1 puis •≡.', test:listAfterTextTest('Jour 1 - Arrivée','ul',4), targets:['#btnBulletList'] },
      { num:5, txt:'<b>Surligner</b> « Visite de la Sagrada Familia » (activité incontournable)', hint:H.select+'utilisez le surligneur.', test:highlightTest('Sagrada Familia'), targets:['#highlightColorButton'] },
      { num:6, txt:'Mettre « Après-midi libre à la plage de la Barceloneta » en <span style="color:#4472c4"><b>bleu</b></span> (temps libre)', hint:'Sélection → couleur bleu.', test:colorTest('Après-midi libre',false,'blue'), targets:['#textColorButton'] },
      { num:7, txt:'Mettre les lieux clés « Sagrada Familia », « Parc Güell » et « Musée Picasso » en <b>gras</b>', hint:'Sélectionnez chaque lieu puis <b>G</b>.', test:()=> fmtTest('Parc Güell',['B','STRONG'])() && fmtTest('Musée Picasso',['B','STRONG'])(), targets:['#btnBold'] },
      { num:8, txt:'<u>Souligner</u> « Points d\'attention »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('Points d\'attention',['U']), targets:['#btnUnderline'] },
    ],
    model:`<p style="text-align:center"><b>Itinéraire de voyage - Barcelone</b></p><p style="text-align:center"><i>Séjour du 4 au 7 août 2026</i></p><p><b>Jour 1 - Arrivée</b></p><ul><li>9h00 : Arrivée à l'aéroport de Barcelone</li><li>11h00 : Installation à l'hôtel</li><li>15h00 : Visite de la <b><span style="background-color:yellow">Sagrada Familia</span></b></li><li>19h00 : Temps libre</li></ul><p><b>Jour 2 - Le centre historique</b></p><p>9h00 : Visite du Quartier Gothique<br>13h00 : Déjeuner sur les Ramblas<br>16h00 : <b>Musée Picasso</b><br>20h00 : Dîner de spécialités catalanes</p><p><b>Jour 3 - Parc Güell et plage</b></p><p>10h00 : <b>Parc Güell</b><br>14h00 : <span style="color:#4472c4">Après-midi libre à la plage de la Barceloneta</span><br>20h00 : Spectacle de flamenco</p><p><b>Jour 4 - Départ</b></p><p>10h00 : Derniers achats souvenirs<br>13h00 : Départ pour l'aéroport</p><p><u>Points d'attention</u> : prévoir des chaussures confortables pour les visites à pied.</p>`
  }
];
