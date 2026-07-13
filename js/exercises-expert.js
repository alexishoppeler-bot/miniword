/* ================= EXERCICES - NIVEAU EXPERT ================= */
const EXERCISES_EXPERT = [
  {
    name:'Le rapport financier annuel',
    text:`Rapport financier annuel 2026
Société Norivest SA

Résumé exécutif

L'exercice 2026 confirme la trajectoire de croissance de Norivest SA. Le chiffre d'affaires progresse fortement tandis que la maîtrise des coûts s'améliore.

Chiffre d'affaires

Le chiffre d'affaires consolidé atteint 12,4 millions d'euros, en hausse de 18% par rapport à l'exercice précédent.

Répartition par activité :
Vente de produits
Prestations de services
Licences logicielles

Charges d'exploitation

Les charges d'exploitation sont maîtrisées grâce à une politique rigoureuse d'optimisation.

Postes de charges :
Charges de personnel
Charges externes
Amortissements

Résultat net

Le résultat net s'établit à 1,8 million d'euros, soit une marge nette de 14,5%.

Attention : ce résultat intègre un élément exceptionnel de 200 000 euros lié à une cession d'actifs.

Perspectives 2027

Trois axes stratégiques :
Expansion à l'international
Renforcement de l'équipe R&D
Digitalisation des processus internes

Synthèse chiffrée :

Conclusion

Norivest SA aborde 2027 avec confiance, forte d'une situation financière saine et d'une stratégie de croissance claire.

Rapport certifié par le cabinet d'audit externe, mars 2027.`,
    consignes:[
      { num:1, txt:'Titre en <b>« Titre 1 »</b>, <b>centré</b>, taille <b>24 minimum</b>', hint:'Cliquez → Styles → Titre 1 → ≡ → taille de police 24.', test:()=> h1Test('Rapport financier')() && hasAlign('Rapport financier','center') && sizeAtLeastTest('Rapport financier', 31)(), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#fontSizeSelect'] },
      { num:2, txt:'Nom de la société en <i>italique</i>, <b>centré</b>, police <b>Georgia</b>', hint:'Sélection → <i>I</i> → ≡ → Police Georgia.', test:()=> hasFormatted('Norivest SA',['I','EM']) && hasAlign('Norivest SA','center') && fontTest('Norivest SA','Georgia')(), targets:['#btnItalic','#btnAlignCenter','#fontNameSelect'] },
      { num:3, txt:'« Résumé exécutif », « Perspectives 2027 » et « Conclusion » en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 2.', test:()=> h2Test('Résumé exécutif')() && h2Test('Perspectives 2027')() && h2Test('Conclusion')(), targets:['.style-card[data-block="h2"]'] },
      { num:4, txt:'« Chiffre d\'affaires », « Charges d\'exploitation » et « Résultat net » en style <b>« Titre 3 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 3.', test:()=> !!editor.querySelector('h3') && [...editor.querySelectorAll('h3')].length >= 3, targets:['.style-card[data-block="h3"]'] },
      { num:5, txt:'« 12,4 millions d\'euros » et « 18% » en <b>gras</b> <span style="color:green">vert</span>', hint:'Sélectionnez chaque valeur → <b>G</b> → vert.', test:()=> colorTest('12,4 millions',true,'green')() && colorTest('18%',true,'green')(), targets:['#btnBold','#textColorButton'] },
      { num:6, txt:'Répartition par activité en <b>liste numérotée</b> (3)', hint:'Sélectionnez les 3 lignes → 1≡.', test:listAfterTextTest('Répartition par activité','ol',3), targets:['#btnNumberList'] },
      { num:7, txt:'Postes de charges en <b>liste numérotée</b> (3)', hint:'Sélectionnez les 3 lignes → 1≡.', test:listAfterTextTest('Postes de charges','ol',3), targets:['#btnNumberList'] },
      { num:8, txt:'Axes stratégiques en <b>liste à puces</b> (3)', hint:'Sélectionnez les 3 lignes → •≡.', test:listAfterTextTest('Trois axes stratégiques','ul',3), targets:['#btnBulletList'] },
      { num:9, txt:'« 1,8 million d\'euros » et « 14,5% » <u>soulignés</u>', hint:'Sélectionnez chaque valeur → <u>S</u>.', test:()=> fmtTest('1,8 million',['U'])() && fmtTest('14,5%',['U'])(), targets:['#btnUnderline'] },
      { num:10, txt:'<b>Surligner</b> la phrase « Attention : ce résultat... »', hint:'Sélection → surligneur.', test:highlightTest('élément exceptionnel'), targets:['#highlightColorButton'] },
      { num:15, txt:'<b>Justifier</b> le paragraphe de conclusion avec un <b>interligne de 1,5</b>', hint:'Cliquez dans le paragraphe → ☰☰, puis menu ⇅ → 1,5.', test:()=> hasAlign('situation financière saine','justify') && lineSpacingTest('situation financière saine','1.5')(), targets:['#btnAlignJustify','select[onchange="setLineHeight(this)"]'] },
      { num:17, txt:'La mention de certification <b>alignée à droite</b> et en <i>italique</i>, taille <b>9</b>', hint:'Sélection → <i>I</i> → taille 9 → ⇥.', test:()=> hasAlign('Rapport certifié','right') && hasFormatted('Rapport certifié',['I','EM']), targets:['#btnAlignRight','#btnItalic','#fontSizeSelect'] },
    ],
    model:`<h1 style="text-align:center;font-size:24pt">Rapport financier annuel 2026</h1><p style="text-align:center"><i style="font-family:Georgia">Société Norivest SA</i></p><h2>Résumé exécutif</h2><p>L'exercice 2026 confirme la trajectoire de croissance de Norivest SA. Le chiffre d'affaires progresse fortement tandis que la maîtrise des coûts s'améliore.</p><h3>Chiffre d'affaires</h3><p>Le chiffre d'affaires consolidé atteint <b><span style="color:green">12,4 millions d'euros</span></b>, en hausse de <b><span style="color:green">18%</span></b> par rapport à l'exercice précédent.</p><p>Répartition par activité :</p><ol><li>Vente de produits</li><li>Prestations de services</li><li>Licences logicielles</li></ol><h3>Charges d'exploitation</h3><p>Les charges d'exploitation sont maîtrisées grâce à une politique rigoureuse d'optimisation.</p><p>Postes de charges :</p><ol><li>Charges de personnel</li><li>Charges externes</li><li>Amortissements</li></ol><h3>Résultat net</h3><p>Le résultat net s'établit à <u>1,8 million d'euros</u>, soit une marge nette de <u>14,5%</u>.</p><p><span style="background-color:yellow">Attention : ce résultat intègre un élément exceptionnel de 200 000 euros lié à une cession d'actifs.</span></p><h2>Perspectives 2027</h2><p>Trois axes stratégiques :</p><ul><li>Expansion à l'international</li><li>Renforcement de l'équipe R&D</li><li>Digitalisation des processus internes</li></ul><p>Synthèse chiffrée : CA 2026 (12,4 M€) | Résultat net 2026 (1,8 M€) | Marge 2026 (14,5%) | Charges 2026 (10,6 M€)</p><h2>Conclusion</h2><p style="text-align:justify;line-height:1.5">Norivest SA aborde 2027 avec confiance, forte d'une situation financière saine et d'une stratégie de croissance claire.</p><hr><p style="text-align:right;font-size:9pt"><i>Rapport certifié par le cabinet d'audit externe, mars 2027.</i></p>`
  },
  {
    name:'Le dossier de presse',
    text:`Dossier de presse
Lancement du produit NovaTech X1

Communiqué de presse

Pour diffusion immédiate - 20 août 2026

NovaTech annonce aujourd'hui le lancement de son nouveau produit phare, le X1, résultat de trois années de recherche et développement.

Le produit en bref

Le NovaTech X1 est un dispositif connecté qui révolutionne la gestion de l'énergie domestique. Il permet de réduire la consommation électrique de 30% en moyenne.

Caractéristiques techniques :
Autonomie de 72 heures
Connectivité Wi-Fi et Bluetooth
Compatible avec 200 appareils
Application mobile dédiée

Citation du fondateur

« Le X1 représente l'aboutissement de notre vision : rendre la technologie énergétique accessible à tous. »

Marc Alonso, PDG de NovaTech

Disponibilité et prix

Le produit sera disponible dès le 15 septembre 2026 dans tous les points de vente partenaires.

Gammes proposées :
X1 Essentiel - 149 euros
X1 Pro - 249 euros
X1 Premium - 349 euros

Attention : les précommandes ouvrent le 25 août avec une remise de lancement de 15%.

À propos de NovaTech

NovaTech est un leader européen dans la conception de solutions énergétiques intelligentes, fondé en 2018.

Chiffres clés :

Contact presse

Service communication
presse@novatech.eu
01 47 85 96 32

Fin du communiqué`,
    consignes:[
      { num:1, txt:'Titre principal en <b>« Titre 1 »</b>, <b>centré</b>, <b>gras</b>', hint:'Cliquez → Styles → Titre 1 → <b>G</b> → ≡.', test:()=> h1Test('Dossier de presse')() && hasAlign('Dossier de presse','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#btnBold'] },
      { num:2, txt:'Nom du produit en <i>italique</i>, <b>centré</b>, taille <b>16 minimum</b>', hint:'Sélection → <i>I</i> → ≡ → taille 16.', test:()=> hasFormatted('NovaTech X1',['I','EM']) && hasAlign('Lancement du produit','center') && sizeAtLeastTest('Lancement du produit', 21)(), targets:['#btnItalic','#btnAlignCenter','#fontSizeSelect'] },
      { num:3, txt:'« Communiqué de presse », « Le produit en bref », « Citation du fondateur », « Disponibilité et prix », « À propos de NovaTech », « Contact presse » en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 2.', test:()=> h2Test('Communiqué de presse')() && h2Test('Le produit en bref')() && h2Test('Disponibilité et prix')() && h2Test('Contact presse')(), targets:['.style-card[data-block="h2"]'] },
      { num:4, txt:'« Pour diffusion immédiate... » en <b>gras</b> <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('diffusion immédiate',true), targets:['#btnBold','#textColorButton'] },
      { num:5, txt:'Caractéristiques techniques en <b>liste à puces</b> (4)', hint:'Sélectionnez les 4 lignes → •≡.', test:listAfterTextTest('Caractéristiques techniques','ul',4), targets:['#btnBulletList'] },
      { num:6, txt:'La citation entre guillemets en <i>italique</i>', hint:'Sélection → <i>I</i>.', test:()=> hasFormatted('aboutissement',['I','EM']), targets:['#btnItalic'] },
      { num:7, txt:'Le nom du fondateur <b>aligné à droite</b>', hint:'Cliquez dans la ligne → ⇥.', test:alignTest('Marc Alonso','right'), targets:['#btnAlignRight'] },
      { num:8, txt:'Les 3 gammes de prix en <b>liste numérotée</b>', hint:'Sélectionnez les 3 lignes → 1≡.', test:listAfterTextTest('Gammes proposées','ol',3), targets:['#btnNumberList'] },
      { num:9, txt:'Chaque prix (149, 249, 349 euros) en <b>gras</b>', hint:'Sélectionnez chaque prix → <b>G</b>.', test:()=> fmtTest('149 euros',['B','STRONG'])() && fmtTest('249 euros',['B','STRONG'])(), targets:['#btnBold'] },
      { num:10, txt:'<b>Surligner</b> la phrase sur les précommandes', hint:'Sélection → surligneur.', test:highlightTest('remise de lancement'), targets:['#highlightColorButton'] },
      { num:11, txt:'« Chiffres clés » en style <b>« Titre 3 »</b>, puis les 2 chiffres (320 collaborateurs, 14 pays) en <b>gras</b>', hint:'Cliquez dans le titre → Styles → Titre 3, puis sélectionnez chaque chiffre → <b>G</b>.', test:()=> [...editor.querySelectorAll('h3')].some(h=>h.textContent.includes('Chiffres clés')) && fmtTest('320 collaborateurs',['B','STRONG'])(), targets:['.style-card[data-block="h3"]','#btnBold'] },
      { num:12, txt:'<b>Surligner</b> « 14 pays couverts »', hint:'Sélection → surligneur.', test:highlightTest('14 pays couverts'), targets:['#highlightColorButton'] },
      { num:13, txt:'Le paragraphe « NovaTech est un leader... » <b>justifié</b>', hint:'Cliquez dans le paragraphe → ☰☰.', test:alignTest('leader européen','justify'), targets:['#btnAlignJustify'] },
      { num:14, txt:'Les coordonnées presse en police <b>Verdana</b>', hint:'Sélectionnez le bloc de contact (Service communication, email, téléphone) → Police → Verdana.', test:fontTest('presse@novatech','Verdana'), targets:['#fontNameSelect'] },
      { num:15, txt:'« Fin du communiqué » <b>centré</b>', hint:'Cliquez dans la ligne → ≡.', test:()=> hasAlign('Fin du communiqué','center'), targets:['#btnAlignCenter'] },
      { num:16, txt:'Mettre « 30% en moyenne » en <b>gras</b> <span style="color:green">vert</span>', hint:'Sélection → <b>G</b> → vert.', test:colorTest('30% en moyenne',true,'green'), targets:['#btnBold','#textColorButton'] },
    ],
    model:`<h1 style="text-align:center"><b>Dossier de presse</b></h1><p style="text-align:center;font-size:16pt"><i>Lancement du produit NovaTech X1</i></p><h2>Communiqué de presse</h2><p><b><span style="color:red">Pour diffusion immédiate - 20 août 2026</span></b></p><p>NovaTech annonce aujourd'hui le lancement de son nouveau produit phare, le X1, résultat de trois années de recherche et développement.</p><h2>Le produit en bref</h2><p>Le NovaTech X1 est un dispositif connecté qui révolutionne la gestion de l'énergie domestique. Il permet de réduire la consommation électrique de <b><span style="color:green">30% en moyenne</span></b>.</p><p>Caractéristiques techniques :</p><ul><li>Autonomie de 72 heures</li><li>Connectivité Wi-Fi et Bluetooth</li><li>Compatible avec 200 appareils</li><li>Application mobile dédiée</li></ul><h2>Citation du fondateur</h2><p style="margin-left:40px"><i>« Le X1 représente l'aboutissement de notre vision : rendre la technologie énergétique accessible à tous. »</i></p><p style="text-align:right">Marc Alonso, PDG de NovaTech</p><h2>Disponibilité et prix</h2><p>Le produit sera disponible dès le 15 septembre 2026 dans tous les points de vente partenaires.</p><p>Gammes proposées :</p><ol><li>X1 Essentiel - <b>149 euros</b></li><li>X1 Pro - <b>249 euros</b></li><li>X1 Premium - <b>349 euros</b></li></ol><p><span style="background-color:yellow">Attention : les précommandes ouvrent le 25 août avec une remise de lancement de 15%.</span></p><h2>À propos de NovaTech</h2><p style="text-align:justify">NovaTech est un leader européen dans la conception de solutions énergétiques intelligentes, fondé en 2018.</p><h3>Chiffres clés</h3><p><b>320 collaborateurs</b> | <span style="background-color:yellow">14 pays couverts</span></p><h2>Contact presse</h2><p><span style="font-family:Verdana">Service communication<br>presse@novatech.eu<br>01 47 85 96 32</span></p><p style="text-align:center;font-size:9pt">Fin du communiqué</p>`
  },
  {
    name:'Le plan de projet détaillé',
    text:`Plan de projet
Refonte du système d'information

Vue d'ensemble

Ce document présente le plan détaillé de la refonte du système d'information de l'entreprise, incluant le calendrier, les ressources et les risques identifiés.

Objectifs du projet

Moderniser l'infrastructure technique
Améliorer la sécurité des données
Réduire les coûts de maintenance de 25%
Former l'ensemble des équipes

Phases du projet

Étapes principales :
Phase 1 : Audit et diagnostic
Phase 2 : Conception de l'architecture
Phase 3 : Développement et tests
Phase 4 : Déploiement et formation

Budget prévisionnel

Le budget total alloué au projet s'élève à 450 000 euros, réparti sur 18 mois.

Répartition budgétaire :
Développement
Infrastructure
Formation
Contingence

Équipe projet

Rôles clés :
Chef de projet
Architecte technique
Développeurs
Responsable qualité

Risques identifiés

Attention : le principal risque concerne le respect des délais en raison de la complexité de l'intégration avec les systèmes existants.

Risques principaux :
Dépassement de délais
Résistance au changement
Problèmes de compatibilité technique

Indicateurs de suivi

Le taux de complétion actuel est de 0%, avec un objectif de 100% de conformité aux exigences.

Tableau de bord :

Validation

Ce plan de projet a été validé par le comité de pilotage le 5 janvier 2027.

Document confidentiel - Direction des systèmes d'information`,
    consignes:[
      { num:1, txt:'Titre en <b>« Titre 1 »</b>, <b>centré</b>, police <b>Arial</b>, taille <b>26 minimum</b>', hint:'Cliquez → Styles → Titre 1 → ≡ → Police Arial → taille 26.', test:()=> h1Test('Plan de projet')() && hasAlign('Plan de projet','center') && fontTest('Plan de projet','Arial')() && sizeAtLeastTest('Plan de projet', 34)(), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#fontNameSelect','#fontSizeSelect'] },
      { num:2, txt:'Sous-titre en <i>italique</i>, <b>centré</b>', hint:'Sélection → <i>I</i> → ≡.', test:()=> hasFormatted('Refonte du système',['I','EM']) && hasAlign('Refonte du système','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'« Vue d\'ensemble », « Budget prévisionnel », « Équipe projet », « Risques identifiés », « Indicateurs de suivi », « Validation » en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 2.', test:()=> h2Test('Vue d\'ensemble')() && h2Test('Budget prévisionnel')() && h2Test('Équipe projet')() && h2Test('Risques identifiés')() && h2Test('Indicateurs de suivi')() && h2Test('Validation')(), targets:['.style-card[data-block="h2"]'] },
      { num:4, txt:'« Objectifs du projet » et « Phases du projet » en style <b>« Titre 3 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 3.', test:()=> [...editor.querySelectorAll('h3')].length >= 2, targets:['.style-card[data-block="h3"]'] },
      { num:5, txt:'Objectifs en <b>liste à puces</b> (4)', hint:'Sélectionnez les 4 lignes → •≡.', test:listAfterTextTest('Objectifs du projet','ul',4), targets:['#btnBulletList'] },
      { num:6, txt:'« 25% » en <b>gras</b> <span style="color:green">vert</span>', hint:'Sélection → <b>G</b> → vert.', test:colorTest('25%',true,'green'), targets:['#btnBold','#textColorButton'] },
      { num:7, txt:'Les 4 phases en <b>liste numérotée</b>', hint:'Sélectionnez les 4 lignes → 1≡.', test:listAfterTextTest('Étapes principales','ol',4), targets:['#btnNumberList'] },
      { num:8, txt:'« 450 000 euros » en <b>gras</b> <span style="color:red">rouge</span>, et « 18 mois » <u>souligné</u>', hint:'Sélectionnez chaque valeur → mise en forme demandée.', test:()=> colorTest('450 000',true)() && fmtTest('18 mois',['U'])(), targets:['#btnBold','#textColorButton','#btnUnderline'] },
      { num:9, txt:'Répartition budgétaire en <b>liste à puces</b> (4)', hint:'Sélectionnez les 4 lignes → •≡.', test:listAfterTextTest('Répartition budgétaire','ul',4), targets:['#btnBulletList'] },
      { num:10, txt:'Rôles clés en <b>liste numérotée</b> (4)', hint:'Sélectionnez les 4 lignes → 1≡.', test:listAfterTextTest('Rôles clés','ol',4), targets:['#btnNumberList'] },
      { num:11, txt:'<b>Surligner</b> la phrase « Attention : le principal risque... »', hint:'Sélection → surligneur.', test:highlightTest('principal risque'), targets:['#highlightColorButton'] },
      { num:12, txt:'Risques principaux en <b>liste à puces</b> (3)', hint:'Sélectionnez les 3 lignes → •≡.', test:listAfterTextTest('Risques principaux','ul',3), targets:['#btnBulletList'] },
      { num:14, txt:'Mettre chaque poste budgétaire de la répartition en <i>italique</i>', hint:'Sélectionnez les 4 lignes → <i>I</i>.', test:fmtTest('Contingence',['I','EM']), targets:['#btnItalic'] },
      { num:15, txt:'Le tableau de bord : mettre <b>« Avancement global »</b> et <b>« Budget consommé »</b> en <b>gras</b>', hint:'Sélection → <b>G</b> pour chaque libellé.', test:()=> hasFormatted('Avancement global',['B','STRONG']) && hasFormatted('Budget consommé',['B','STRONG']), targets:['#btnBold'] },
      { num:16, txt:'<b>Surligner</b> les deux objectifs « Cible 100% » du tableau de bord', hint:'Sélection → surligneur.', test:highlightTest('Cible 100%'), targets:['#highlightColorButton'] },
      { num:17, txt:'Le paragraphe de validation <b>justifié</b> avec un <b>interligne de 1,5</b>', hint:'Cliquez dans le paragraphe → ☰☰, puis menu ⇅ → 1,5.', test:()=> hasAlign('comité de pilotage','justify') && lineSpacingTest('comité de pilotage','1.5')(), targets:['#btnAlignJustify','select[onchange="setLineHeight(this)"]'] },
      { num:18, txt:'Insérer une <b>ligne horizontale</b> avant la mention de confidentialité', hint:'Cliquez avant « Document confidentiel » → Mise en page → Ligne.', test:hrBeforeTextTest('Document confidentiel'), targets:['button[onclick="insertHorizontalRuleAtSelection()"]'] },
      { num:19, txt:'La mention de confidentialité <b>centrée</b>, <b>gras</b> et <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge → ≡.', test:()=> hasAlign('Document confidentiel','center') && colorTest('Document confidentiel',true)(), targets:['#btnAlignCenter','#btnBold','#textColorButton'] },
      { num:20, txt:'Personnaliser l\'<b>en-tête</b> du document avec votre nom', hint:'Double-cliquez sur la zone d\'en-tête (tout en haut de la page), tapez votre nom, puis cliquez dans le document.', test:()=> typeof headerCustomized === 'function' && headerCustomized(), targets:['.page-header-band'] },
    ],
    model:`<h1 style="text-align:center;font-family:Arial;font-size:26pt">Plan de projet</h1><p style="text-align:center"><i>Refonte du système d'information</i></p><h2>Vue d'ensemble</h2><p>Ce document présente le plan détaillé de la refonte du système d'information de l'entreprise, incluant le calendrier, les ressources et les risques identifiés.</p><h3>Objectifs du projet</h3><ul><li>Moderniser l'infrastructure technique</li><li>Améliorer la sécurité des données</li><li>Réduire les coûts de maintenance de <b><span style="color:green">25%</span></b></li><li>Former l'ensemble des équipes</li></ul><h3>Phases du projet</h3><p>Étapes principales :</p><ol><li>Phase 1 : Audit et diagnostic</li><li>Phase 2 : Conception de l'architecture</li><li>Phase 3 : Développement et tests</li><li>Phase 4 : Déploiement et formation</li></ol><h2>Budget prévisionnel</h2><p>Le budget total alloué au projet s'élève à <b><span style="color:red">450 000 euros</span></b>, réparti sur <u>18 mois</u>.</p><p>Répartition budgétaire :</p><ul><li><i>Développement</i></li><li><i>Infrastructure</i></li><li><i>Formation</i></li><li><i>Contingence</i></li></ul><h2>Équipe projet</h2><p>Rôles clés :</p><ol><li>Chef de projet</li><li>Architecte technique</li><li>Développeurs</li><li>Responsable qualité</li></ol><h2>Risques identifiés</h2><p><span style="background-color:yellow">Attention : le principal risque concerne le respect des délais en raison de la complexité de l'intégration avec les systèmes existants.</span></p><p>Risques principaux :</p><ul><li>Dépassement de délais</li><li>Résistance au changement</li><li>Problèmes de compatibilité technique</li></ul><h2>Indicateurs de suivi</h2><p>Le taux de complétion actuel est de 0%, avec un objectif de 100% de conformité aux exigences.</p><p>Tableau de bord :</p><p><b>Avancement global</b> : <span style="background-color:yellow">Cible 100%</span>, Actuel 0%<br><b>Budget consommé</b> : <span style="background-color:yellow">Cible 100%</span> (450k€), Actuel 0€</p><h2>Validation</h2><p style="text-align:justify;line-height:1.5">Ce plan de projet a été validé par le comité de pilotage le 5 janvier 2027.</p><hr><p style="text-align:center;font-size:9pt"><b><span style="color:red">Document confidentiel - Direction des systèmes d'information</span></b></p>`
  },
  {
    name:'La présentation scientifique',
    text:`Présentation scientifique : la molécule d'eau et l'énergie

Introduction

Cette présentation aborde la structure de la molécule d'eau, les échanges d'énergie et quelques ordres de grandeur utilisés en physique-chimie.

Énergie et relativité

Albert Einstein a établi la célèbre équation E=mc2, reliant l'énergie E, la masse m et la vitesse de la lumière c.

La vitesse de la lumière dans le vide est d'environ 3.10^8 mètres par seconde.

Structure de la molécule d'eau

La molécule d'eau est composée de deux atomes d'hydrogène et d'un atome d'oxygène, ce qui lui donne la formule H2O.

Étapes de la synthèse de l'eau :
Rapprochement des atomes d'hydrogène et d'oxygène
Formation des liaisons covalentes
Stabilisation de la molécule H2O
Libération d'énergie sous forme de chaleur

Équation de la réaction :
2H2 + O2 → 2H2O

Le dioxyde de carbone

Le CO2, ou dioxyde de carbone, est un gaz à effet de serre présent naturellement dans l'atmosphère terrestre.

Résultats et observations clés :

La concentration de CO2 dans l'atmosphère a fortement augmenté depuis l'ère industrielle.
La combustion libère de grandes quantités de CO2.
Une molécule d'eau contient 2 atomes d'hydrogène pour 1 atome d'oxygène.

Conclusion

Ces notions fondamentales de physique-chimie permettent de mieux comprendre notre environnement et les grands enjeux énergétiques actuels.

Sources : manuel de physique-chimie, programme de terminale.`,
    consignes:[
      { num:1, txt:'Titre principal en style <b>« Titre 1 »</b> et <b>centré</b>', hint:'Cliquez dans le titre → Styles → Titre 1, puis ≡.', test:()=> h1Test('Présentation scientifique')() && hasAlign('Présentation scientifique','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter'] },
      { num:2, txt:'« Introduction », « Structure de la molécule d\'eau », « Énergie et relativité », « Le dioxyde de carbone » et « Conclusion » en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque section → Styles → Titre 2.', test:()=> h2Test('Introduction')() && h2Test('Structure de la molécule')() && h2Test('Énergie et relativité')() && h2Test('dioxyde de carbone')() && h2Test('Conclusion')(), targets:['.style-card[data-block="h2"]'] },
      { num:3, txt:'Dans l\'équation « E=mc2 », mettre le <b>« 2 » en exposant</b> (E=mc²)', hint:'Sélectionnez le chiffre 2 après « mc » → bouton x² (groupe Police) ou Ctrl+Maj+=.', test:superscriptTest('2'), targets:['#btnSuperscript'] },
      { num:4, txt:'Dans « 3.10^8 mètres par seconde », mettre le <b>« 8 » en exposant</b> (3.10⁸)', hint:'Sélectionnez le chiffre 8 → bouton x² (groupe Police) ou Ctrl+Maj+=.', test:superscriptTest('8'), targets:['#btnSuperscript'] },
      { num:5, txt:'Dans la formule de l\'eau « H2O », mettre le <b>« 2 » en indice</b> (H₂O)', hint:'Sélectionnez uniquement le chiffre 2 dans H2O → bouton x₂ (groupe Police) ou Ctrl+=.', test:()=> [...editor.querySelectorAll('*')].some(el => el.textContent.trim() === '2' && (el.tagName === 'SUB' || (el.style && el.style.verticalAlign === 'sub'))), targets:['#btnSubscript'] },
      { num:6, txt:'Les 4 étapes de la synthèse de l\'eau en <b>liste numérotée</b>', hint:'Sélectionnez les 4 lignes puis 1≡.', test:listAfterTextTest('Étapes de la synthèse','ol',4), targets:['#btnNumberList'] },
      { num:7, txt:'« Albert Einstein » en <b>gras</b> et <span style="color:#4472c4">bleu</span>', hint:'Sélection → <b>G</b> → bleu.', test:()=> hasFormatted('Albert Einstein',['B','STRONG']) && checkColor('Albert Einstein',false,'blue'), targets:['#btnBold','#textColorButton'] },
      { num:8, txt:'Les 3 résultats et observations clés en <b>liste à puces</b>', hint:'Sélectionnez les 3 lignes puis •≡.', test:listAfterTextTest('Résultats et observations clés','ul',3), targets:['#btnBulletList'] },
      { num:9, txt:'Mettre « fortement augmenté » en <b>gras</b> et <span style="color:red">rouge</span> (donnée clé à retenir)', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('fortement augmenté',true), targets:['#btnBold','#textColorButton'] },
      { num:10, txt:'Sources <b>alignées à droite</b> et en <i>italique</i>', hint:'Sélection → <i>I</i>, puis ⇥.', test:()=> hasAlign('Sources','right') && hasFormatted('manuel de physique-chimie',['I','EM']), targets:['#btnAlignRight','#btnItalic'] },
    ],
    model:`<h1 style="text-align:center">Présentation scientifique : la molécule d'eau et l'énergie</h1><h2>Introduction</h2><p>Cette présentation aborde la structure de la molécule d'eau, les échanges d'énergie et quelques ordres de grandeur utilisés en physique-chimie.</p><h2>Énergie et relativité</h2><p><b><span style="color:#4472c4">Albert Einstein</span></b> a établi la célèbre équation E=mc<sup>2</sup>, reliant l'énergie E, la masse m et la vitesse de la lumière c.</p><p>La vitesse de la lumière dans le vide est d'environ 3.10<sup>8</sup> mètres par seconde.</p><h2>Structure de la molécule d'eau</h2><p>La molécule d'eau est composée de deux atomes d'hydrogène et d'un atome d'oxygène, ce qui lui donne la formule H<sub>2</sub>O.</p><p>Étapes de la synthèse de l'eau :</p><ol><li>Rapprochement des atomes d'hydrogène et d'oxygène</li><li>Formation des liaisons covalentes</li><li>Stabilisation de la molécule H<sub>2</sub>O</li><li>Libération d'énergie sous forme de chaleur</li></ol><p>Équation de la réaction :<br>2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O</p><h2>Le dioxyde de carbone</h2><p>Le CO<sub>2</sub>, ou dioxyde de carbone, est un gaz à effet de serre présent naturellement dans l'atmosphère terrestre.</p><p>Résultats et observations clés :</p><ul><li>La concentration de CO<sub>2</sub> dans l'atmosphère a <b><span style="color:red">fortement augmenté</span></b> depuis l'ère industrielle.</li><li>La combustion libère de grandes quantités de CO<sub>2</sub>.</li><li>Une molécule d'eau contient 2 atomes d'hydrogène pour 1 atome d'oxygène.</li></ul><h2>Conclusion</h2><p>Ces notions fondamentales de physique-chimie permettent de mieux comprendre notre environnement et les grands enjeux énergétiques actuels.</p><hr><p style="text-align:right"><i>Sources : manuel de physique-chimie, programme de terminale.</i></p>`
  }
];
