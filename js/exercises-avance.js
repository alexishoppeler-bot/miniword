/* ================= EXERCICES - NIVEAU AVANCE ================= */
const EXERCISES_AVANCE = [
  {
    name:'Le compte-rendu de réunion',
    text:`Compte-rendu de réunion

Service communication - Projet site web

Date : 12 mars 2026

Participants : Marie Laurent, Karim Benali, Sophie Muller

Ordre du jour :
Validation de la maquette
Choix de l'hébergeur
Planning de mise en ligne

Décisions prises :
La maquette version 3 est validée
Le budget est fixé à 5000 euros
La mise en ligne est prévue pour le 15 juin

L'ancienne proposition de logo est abandonnée.

Attention : la date limite de livraison des contenus est le 30 avril.

Répartition des tâches :

Prochaine réunion le 26 mars 2026.`,
    consignes:[
      { num:1, txt:'Titre en style <b>« Titre 1 »</b>, <b>centré</b> ET en <span style="color:red">rouge</span>', hint:'Cliquez dans le titre → menu Styles → Titre 1, puis ≡, puis couleur rouge.', test:()=> h1Test('Compte-rendu')() && hasAlign('Compte-rendu','center') && checkColor('Compte-rendu',false), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#textColorButton'] },
      { num:2, txt:'Sous-titre en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('Service communication',['I','EM']) && hasAlign('Service communication','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'Aligner la <b>date à droite</b>', hint:'Cliquez dans la date puis ⇥.', test:alignTest('12 mars','right'), targets:['#btnAlignRight'] },
      { num:4, txt:'<u>Souligner</u> les noms des participants', hint:'Sélectionnez les trois noms puis <u>S</u>.', test:fmtTest('Marie Laurent',['U']), targets:['#btnUnderline'] },
      { num:5, txt:'Ordre du jour en <b>liste numérotée</b>', hint:'Sélectionnez les 3 lignes puis 1≡.', test:listAfterTextTest('Ordre du jour', 'ol', 3), targets:['#btnNumberList'] },
      { num:6, txt:'Décisions prises en <b>liste à puces</b>', hint:'Sélectionnez les 3 lignes puis •≡.', test:listAfterTextTest('Décisions prises', 'ul', 3), targets:['#btnBulletList'] },
      { num:7, txt:'<s>Barrer</s> la phrase sur l\'ancien logo', hint:H.select+'cliquez sur <s>B</s>.', test:fmtTest('ancienne proposition',['S','STRIKE','DEL']), targets:['#btnStrike'] },
      { num:8, txt:'La phrase « Attention... » <b>surlignée</b> ET en <b>gras</b> (double mise en évidence)', hint:H.select+'surlignage jaune puis <b>G</b>.', test:()=> checkHighlight('date limite') && hasFormatted('date limite',['B','STRONG']), targets:['#highlightColorButton','#btnBold'] },
      { num:9, txt:'« 5000 euros » en <b>gras</b> ET <span style="color:red">rouge</span> ET <u>souligné</u> (triple mise en forme)', hint:'Sélection → <b>G</b> → rouge → <u>S</u>.', test:()=> colorTest('5000',true)() && hasFormatted('5000',['U']), targets:['#btnBold','#textColorButton','#btnUnderline'] },
    ],
    model:`<h1 style="text-align:center"><span style="color:red">Compte-rendu de réunion</span></h1><p style="text-align:center"><i>Service communication - Projet site web</i></p><p style="text-align:right">Date : 12 mars 2026</p><p>Participants : <u>Marie Laurent, Karim Benali, Sophie Muller</u></p><p>Ordre du jour :</p><ol><li>Validation de la maquette</li><li>Choix de l'hébergeur</li><li>Planning de mise en ligne</li></ol><p>Décisions prises :</p><ul><li>La maquette version 3 est validée</li><li>Le budget est fixé à <b><u><span style="color:red">5000 euros</span></u></b></li><li>La mise en ligne est prévue pour le 15 juin</li></ul><p><s>L'ancienne proposition de logo est abandonnée.</s></p><p><b><span style="background-color:yellow">Attention : la date limite de livraison des contenus est le 30 avril.</span></b></p><p>Répartition des tâches : Rédaction (Marie), Intégration (Karim), Relecture (Sophie).</p><p>Prochaine réunion le 26 mars 2026.</p>`
  },
  {
    name:'Le curriculum vitae',
    text:`Camille Martin

Assistante de direction

06 12 34 56 78 - camille.martin@email.fr

Profil : organisée, rigoureuse et dynamique, je possède cinq ans d'expérience en assistanat de direction.

Compétences :
Gestion d'agenda
Organisation d'événements
Maîtrise du pack Office
Anglais courant

Formation :
BTS Support à l'action managériale (2018)
Baccalauréat STMG (2016)

Expériences professionnelles :

Centres d'intérêt : voyages, photographie, course à pied.`,
    consignes:[
      { num:1, txt:'Le nom en style <b>« Titre 1 »</b>, <b>centré</b> ET en <span style="color:#4472c4">bleu</span> (identité visuelle du CV)', hint:'Cliquez dans le nom → Styles → Titre 1, puis ≡, puis couleur bleue.', test:()=> h1Test('Camille')() && hasAlign('Camille','center') && checkColor('Camille',false,'blue'), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#textColorButton'] },
      { num:2, txt:'« Assistante de direction » en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('Assistante de direction',['I','EM']) && hasAlign('Assistante de direction','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'<b>Centrer</b> les coordonnées (téléphone et email)', hint:'Cliquez dans la ligne puis ≡.', test:alignTest('06 12','center'), targets:['#btnAlignCenter'] },
      { num:4, txt:'« Compétences : » en style <b>« Titre 2 »</b> ET en <span style="color:#4472c4">bleu</span> (cohérence avec le titre)', hint:'Cliquez dans la ligne → Styles → Titre 2, puis couleur bleue.', test:()=> h2Test('Compétences')() && checkColor('Compétences',false,'blue'), targets:['.style-card[data-block="h2"]','#textColorButton'] },
      { num:5, txt:'Compétences en <b>liste à puces</b> (4)', hint:'Sélectionnez les 4 lignes puis •≡.', test:listAfterTextTest('Compétences', 'ul', 4), targets:['#btnBulletList'] },
      { num:6, txt:'Formation en <b>liste numérotée</b> (2)', hint:'Sélectionnez les 2 lignes puis 1≡.', test:listAfterTextTest('Formation', 'ol', 2), targets:['#btnNumberList'] },
      { num:7, txt:'<u>Souligner</u> « cinq ans d\'expérience »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('cinq ans',['U']), targets:['#btnUnderline'] },
      { num:8, txt:'« Anglais courant » en <b>gras</b> ET <span style="color:#4472c4">bleu</span> (compétence à mettre en avant)', hint:H.select+'cliquez sur <b>G</b> puis couleur bleue.', test:colorTest('Anglais courant',true,'blue'), targets:['#btnBold','#textColorButton'] },
    ],
    model:`<h1 style="text-align:center"><span style="color:#4472c4">Camille Martin</span></h1><p style="text-align:center"><i>Assistante de direction</i></p><p style="text-align:center">06 12 34 56 78 - camille.martin@email.fr</p><p>Profil : organisée, rigoureuse et dynamique, je possède <u>cinq ans d'expérience</u> en assistanat de direction.</p><h2><span style="color:#4472c4">Compétences :</span></h2><ul><li>Gestion d'agenda</li><li>Organisation d'événements</li><li>Maîtrise du pack Office</li><li><b><span style="color:#4472c4">Anglais courant</span></b></li></ul><p>Formation :</p><ol><li>BTS Support à l'action managériale (2018)</li><li>Baccalauréat STMG (2016)</li></ol><p>Expériences professionnelles :</p><ul><li>2021-2026 : Assistante de direction au Groupe Alpha</li><li>2018-2021 : Assistante administrative à la Société Beta</li></ul><hr><p>Centres d'intérêt : voyages, photographie, course à pied.</p>`
  },
  {
    name:'L\'exposé : le système solaire',
    text:`Le système solaire

Un voyage parmi les planètes

Le système solaire s'est formé il y a 4,6 milliards d'années.

Les planètes rocheuses :
Mercure
Vénus
La Terre
Mars

Les planètes gazeuses :
Jupiter
Saturne
Uranus
Neptune

Attention : Pluton n'est plus considérée comme une planète depuis 2006.

Le Soleil représente 99,8% de la masse du système solaire.

Quelques chiffres :

Sources : encyclopédie scientifique, 2026.`,
    consignes:[
      { num:1, txt:'Titre en style <b>« Titre 1 »</b> et <b>centré</b>', hint:'Cliquez dans le titre → Styles → Titre 1, puis ≡.', test:()=> h1Test('système solaire')() && hasAlign('Le système solaire','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter'] },
      { num:2, txt:'Sous-titre en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('voyage parmi',['I','EM']) && hasAlign('voyage parmi','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'<u>Souligner</u> « 4,6 milliards d\'années »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('4,6 milliards',['U']), targets:['#btnUnderline'] },
      { num:4, txt:'Planètes rocheuses en <b>liste à puces</b> (4)', hint:'Sélectionnez les 4 planètes puis •≡.', test:listAfterTextTest('Les planètes rocheuses', 'ul', 4), targets:['#btnBulletList'] },
      { num:5, txt:'Planètes gazeuses en <b>liste numérotée</b> (4)', hint:'Sélectionnez les 4 planètes puis 1≡.', test:listAfterTextTest('Les planètes gazeuses', 'ol', 4), targets:['#btnNumberList'] },
      { num:6, txt:'<b>Surligner</b> la phrase « Attention : Pluton... »', hint:H.select+'cliquez sur le 2e carré de couleur.', test:highlightTest('Pluton'), targets:['#highlightColorButton'] },
      { num:7, txt:'« 99,8% » en <b>gras</b> <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('99,8%',true), targets:['#btnBold','#textColorButton'] },
      { num:10, txt:'Sources <b>alignées à droite</b> et en <i>italique</i>', hint:'Sélection → <i>I</i>, puis ⇥.', test:()=> hasAlign('Sources','right') && hasFormatted('encyclopédie',['I','EM']), targets:['#btnAlignRight','#btnItalic'] },
    ],
    model:`<h1 style="text-align:center">Le système solaire</h1><p style="text-align:center"><i>Un voyage parmi les planètes</i></p><p>Le système solaire s'est formé il y a <u>4,6 milliards d'années</u>.</p><p>Les planètes rocheuses :</p><ul><li>Mercure</li><li>Vénus</li><li>La Terre</li><li>Mars</li></ul><p>Les planètes gazeuses :</p><ol><li>Jupiter</li><li>Saturne</li><li>Uranus</li><li>Neptune</li></ol><p><span style="background-color:yellow">Attention : Pluton n'est plus considérée comme une planète depuis 2006.</span></p><p>Le Soleil représente <b><span style="color:red">99,8%</span></b> de la masse du système solaire.</p><p>Quelques chiffres : Soleil (1 392 000 km), Terre (12 742 km).</p><hr><p style="text-align:right"><i>Sources : encyclopédie scientifique, 2026.</i></p>`
  },
  {
    name:'Le mémo professionnel',
    text:`MÉMO DE SERVICE

Date : 15 juillet 2026
DE : Directeur Général
À : Tous les collaborateurs
Sujet : Organisation du team-building annuel

Contexte

Suite à la réunion du comité de direction du 10 juillet, nous avons décidé d'organiser notre événement annuel de team-building. Cet événement est crucial pour renforcer la cohésion de nos équipes.

Date et horaires

L'événement aura lieu le samedi 28 septembre 2026, de 9 heures à 18 heures, au Centre de loisirs de la vallée (route de Montagne, 15 km de la ville).

Activités prévues

Randonnée pédestre en montagne
Jeux de groupe et challenges d'équipe
Pique-nique convivial
Atelier de cohésion d'équipe

Modalités de participation

La participation est gratuite pour tous les collaborateurs.
Les conjoints et enfants sont bienvenus (50€ par personne).
Les frais de transport sont pris en charge par l'entreprise.

Démarche d'inscription

Consultez l'intranet avant le 31 août.
Indiquez votre nombre de participants.
Précisez les régimes alimentaires spéciaux.

Important : les places sont limitées à 150 personnes au maximum.

Points essentiels

Les participants doivent apporter des chaussures de randonnée.
Un équipement de pluie est conseillé.
Le repas est gratuit pour tous les participants.

Pour toute question, veuillez contacter le service RH (rh@company.fr).

Signature du Directeur Général`,
    consignes:[
      { num:1, txt:'« MÉMO DE SERVICE » en style <b>« Titre 1 »</b>, <b>centré</b>, ET en <span style="color:#e53935">rouge foncé</span> (combo complet)', hint:'Cliquez → Styles → Titre 1 → ≡ → couleur rouge foncé.', test:()=> h1Test('MÉMO')() && hasAlign('MÉMO','center') && checkColor('MÉMO',false), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#textColorButton'] },
      { num:2, txt:'Les lignes « Date », « DE », « À », « Sujet » en <b>gras</b>', hint:'Sélectionnez chaque ligne → <b>G</b>.', test:()=> fmtTest('Date :',['B','STRONG'])() && fmtTest('DE :',['B','STRONG'])() && fmtTest('À :',['B','STRONG'])(), targets:['#btnBold'] },
      { num:3, txt:'« Contexte », « Date et horaires », « Activités », « Modalités », « Démarche », « Important », « Points essentiels » en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque section → Styles → Titre 2.', test:()=> h2Test('Contexte')() && h2Test('Activités')() && h2Test('Points essentiels')(), targets:['.style-card[data-block="h2"]'] },
      { num:4, txt:'Activités en <b>liste numérotée</b> (4 lignes)', hint:'Sélectionnez les 4 lignes → 1≡.', test:listAfterTextTest('Activités prévues','ol',4), targets:['#btnNumberList'] },
      { num:5, txt:'Modalités en <b>liste à puces</b> (3 lignes)', hint:'Sélectionnez les 3 lignes → •≡.', test:listAfterTextTest('Modalités de participation','ul',3), targets:['#btnBulletList'] },
      { num:6, txt:'Démarche en <b>liste numérotée</b> (3 étapes)', hint:'Sélectionnez → 1≡.', test:listAfterTextTest('Démarche','ol',3), targets:['#btnNumberList'] },
      { num:7, txt:'« 150 personnes au maximum » en <b>gras</b> ET <span style="color:red">rouge</span> ET <u>souligné</u> (information critique)', hint:'Sélection → <b>G</b> → rouge → <u>S</u>.', test:()=> colorTest('150 personnes',true)() && hasFormatted('150 personnes',['U']), targets:['#btnBold','#textColorButton','#btnUnderline'] },
      { num:8, txt:'Les consignes (chaussures, équipement, repas) en <b>liste à puces</b>', hint:'Sélectionnez les 3 consignes → •≡.', test:listAfterTextTest('Points essentiels','ul',3), targets:['#btnBulletList'] },
      { num:9, txt:'Le service RH et l\'email <b>surlignés</b> ET en <i>italique</i> (double mise en valeur du contact)', hint:'Sélection → surligneur → <i>I</i>.', test:()=> checkHighlight('rh@company') && hasFormatted('rh@company',['I','EM']), targets:['#highlightColorButton','#btnItalic'] },
      { num:11, txt:'Aligner la signature du DG à <b>droite</b> en <i>italique</i>', hint:'Sélection → <i>I</i> → ⇥.', test:()=> hasAlign('Signature du Directeur','right') && hasFormatted('Signature du Directeur',['I','EM']), targets:['#btnAlignRight','#btnItalic'] },
    ],
    model:`<h1 style="text-align:center"><span style="color:#e53935">MÉMO DE SERVICE</span></h1><p><b>Date :</b> 15 juillet 2026<br><b>DE :</b> Directeur Général<br><b>À :</b> Tous les collaborateurs<br><b>Sujet :</b> Organisation du team-building annuel</p><h2>Contexte</h2><p>Suite à la réunion du comité de direction du 10 juillet, nous avons décidé d'organiser notre événement annuel de team-building. Cet événement est crucial pour renforcer la cohésion de nos équipes.</p><h2>Date et horaires</h2><p>L'événement aura lieu le samedi 28 septembre 2026, de 9 heures à 18 heures, au Centre de loisirs de la vallée (route de Montagne, 15 km de la ville).</p><h2>Activités prévues</h2><ol><li>Randonnée pédestre en montagne</li><li>Jeux de groupe et challenges d'équipe</li><li>Pique-nique convivial</li><li>Atelier de cohésion d'équipe</li></ol><h2>Modalités de participation</h2><ul><li>La participation est gratuite pour tous les collaborateurs.</li><li>Les conjoints et enfants sont bienvenus (50€ par personne).</li><li>Les frais de transport sont pris en charge par l'entreprise.</li></ul><h2>Démarche d'inscription</h2><ol><li>Consultez l'intranet avant le 31 août.</li><li>Indiquez votre nombre de participants.</li><li>Précisez les régimes alimentaires spéciaux.</li></ol><p><b><u><span style="color:red">Important : les places sont limitées à 150 personnes au maximum.</span></u></b></p><h2>Points essentiels</h2><ul><li>Les participants doivent apporter des chaussures de randonnée.</li><li>Un équipement de pluie est conseillé.</li><li>Le repas est gratuit pour tous les participants.</li></ul><p>Pour toute question, veuillez contacter le <i><span style="background-color:yellow">service RH (rh@company.fr)</span></i>.</p><p style="text-align:right"><i>Signature du Directeur Général</i></p>`
  },
  {
    name:'La brochure commerciale',
    text:`Entreprise Solutions Digitales
Transformons votre activité

À propos de nous

Solutions Digitales est spécialisée dans la transformation numérique des PME depuis 2015. Nous accompagnons plus de 500 entreprises dans leur digitalisation.

Nos services

Conseil en transformation digitale
Audit et diagnostic IT
Développement d'applications web
Cybersécurité et protection des données
Formation et accompagnement d'équipes

Nos points forts

Expertise depuis 8 ans
Équipe composée de 25 professionnels
Approche personnalisée et agile
Support client disponible 24/7
Tarifs transparents et compétitifs

Secteurs d'activité

Secteur public
Secteur privé
PME et start-ups
Associations et ONG

Réalisations marquantes

Nous avons aidé plus de 500 entreprises.
60% de nos clients nous recommandent.
Taux de satisfaction client de 96%.

Tarifs et forfaits

Forfait Bronze : diagnostic (1500 euros)
Forfait Argent : diagnostic + plan d'action (3500 euros)
Forfait Or : accompagnement complet 6 mois (8000 euros)

Témoignages clients

« Grâce à Solutions Digitales, notre productivité a augmenté de 40%. » - Directeur PME

« Une équipe vraiment à l'écoute de nos besoins. » - Responsable IT

Contact

Tel : 04 92 45 67 89
Email : contact@solutions-digitales.fr
Adresse : 42 rue des Innovateurs, 06000 Nice
Web : www.solutions-digitales.fr`,
    consignes:[
      { num:1, txt:'Titre principal en <b>« Titre 1 »</b>, <b>centré</b>, <span style="color:#1976d2">bleu ciel</span>', hint:'Cliquez → Styles → Titre 1 → ≡ → bleu.', test:()=> h1Test('Entreprise')() && hasAlign('Entreprise','center') && checkColor('Entreprise',false,'blue'), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#textColorButton'] },
      { num:2, txt:'« Transformons votre activité » en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i> → ≡.', test:()=> hasFormatted('Transformons',['I','EM']) && hasAlign('Transformons','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'Tous les titres de section en style <b>« Titre 2 »</b>', hint:'À propos, Nos services, Nos points forts, etc. → Styles → Titre 2.', test:()=> h2Test('À propos')() && h2Test('Nos services')() && h2Test('Nos points forts')() && h2Test('Réalisations')(), targets:['.style-card[data-block="h2"]'] },
      { num:4, txt:'Services en <b>liste à puces</b> (5)', hint:'Sélectionnez les 5 services → •≡.', test:listAfterTextTest('Nos services','ul',5), targets:['#btnBulletList'] },
      { num:5, txt:'Points forts en <b>liste à puces</b> (5)', hint:'Sélectionnez → •≡.', test:listAfterTextTest('Nos points forts','ul',5), targets:['#btnBulletList'] },
      { num:6, txt:'Secteurs en <b>liste numérotée</b> (4)', hint:'Sélectionnez → 1≡.', test:listAfterTextTest('Secteurs','ol',4), targets:['#btnNumberList'] },
      { num:7, txt:'Les 3 forfaits en <b>liste numérotée</b>', hint:'Sélectionnez les 3 forfaits → 1≡.', test:listAfterTextTest('Tarifs','ol',3), targets:['#btnNumberList'] },
      { num:8, txt:'Tous les forfaits avec leurs prix en <b>gras</b> <span style="color:green">vert</span>', hint:'Sélection (1500, 3500, 8000) → <b>G</b> → vert.', test:colorTest('1500',false,'green'), targets:['#btnBold','#textColorButton'] },
      { num:9, txt:'Les deux témoignages entre guillemets en <i>italique</i>', hint:'Sélection → <i>I</i>.', test:fmtTest('Grâce à',['I','EM']), targets:['#btnItalic'] },
      { num:11, txt:'Les coordonnées en <b>police Courier New</b>', hint:'Sélectionnez contact@... → Police → Courier.', test:fontTest('contact@','Courier'), targets:['#fontNameSelect'] },
      { num:12, txt:'<b>Surligner</b> « 24/7 »', hint:'Sélection → surligneur.', test:highlightTest('24/7'), targets:['#highlightColorButton'] },
    ],
    model:`<h1 style="text-align:center"><span style="color:#1976d2">Entreprise Solutions Digitales</span></h1><p style="text-align:center"><i>Transformons votre activité</i></p><h2>À propos de nous</h2><p>Solutions Digitales est spécialisée dans la transformation numérique des PME depuis 2015. Nous accompagnons plus de 500 entreprises dans leur digitalisation.</p><h2>Nos services</h2><ul><li>Conseil en transformation digitale</li><li>Audit et diagnostic IT</li><li>Développement d'applications web</li><li>Cybersécurité et protection des données</li><li>Formation et accompagnement d'équipes</li></ul><h2>Nos points forts</h2><ul><li>Expertise depuis 8 ans</li><li>Équipe composée de 25 professionnels</li><li>Approche personnalisée et agile</li><li>Support client disponible <span style="background-color:yellow">24/7</span></li><li>Tarifs transparents et compétitifs</li></ul><h2>Secteurs d'activité</h2><ol><li>Secteur public</li><li>Secteur privé</li><li>PME et start-ups</li><li>Associations et ONG</li></ol><h2>Réalisations marquantes</h2><p><b>Clients accompagnés :</b> 500+ PME de tous secteurs<br><b>Recommandations :</b> 60% de nos clients<br><b>Satisfaction :</b> 96% de taux de satisfaction</p><h2>Tarifs et forfaits</h2><ol><li>Forfait Bronze : diagnostic (<b><span style="color:green">1500 euros</span></b>)</li><li>Forfait Argent : diagnostic + plan d'action (<b><span style="color:green">3500 euros</span></b>)</li><li>Forfait Or : accompagnement complet 6 mois (<b><span style="color:green">8000 euros</span></b>)</li></ol><h2>Témoignages clients</h2><p><i>« Grâce à Solutions Digitales, notre productivité a augmenté de 40%. » - Directeur PME</i></p><p><i>« Une équipe vraiment à l'écoute de nos besoins. » - Responsable IT</i></p><h2>Contact</h2><p><span style="font-family:Courier New">Tel : 04 92 45 67 89<br>Email : contact@solutions-digitales.fr<br>Adresse : 42 rue des Innovateurs, 06000 Nice<br>Web : www.solutions-digitales.fr</span></p>`
  },
  {
    name:'Le rapport de stage',
    text:`Rapport de stage

Stage d'observation - Menuiserie Dubois

Introduction

Du 3 au 7 novembre 2025, j'ai effectué un stage d'observation au sein de la menuiserie Dubois. Ce rapport présente l'entreprise, les activités observées et le bilan de cette semaine de découverte.

L'entreprise

La menuiserie Dubois est une entreprise familiale fondée en 1985. Elle compte douze employés et réalise des meubles sur mesure.

Les activités observées :
Découpe et assemblage du bois
Ponçage et finitions
Livraison chez les clients
Accueil des fournisseurs

Points forts du stage :
Équipe accueillante
Travail varié
Découverte des machines professionnelles

Le planning de ma semaine :

Bilan

Ce stage m'a permis de découvrir le métier de menuisier. La précision et la patience sont essentielles.

Sources : entretien avec M. Dubois, documentation de l'entreprise.`,
    consignes:[
      { num:1, txt:'« Rapport de stage » en style <b>« Titre 1 »</b> et <b>centré</b>', hint:'Cliquez dans le titre → galerie Styles → Titre 1, puis ≡.', test:()=> h1Test('Rapport de stage')() && hasAlign('Rapport de stage','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter'] },
      { num:2, txt:'Sous-titre en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('Stage d\'observation',['I','EM']) && hasAlign('Stage d\'observation','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'« Introduction », « L\'entreprise » et « Bilan » en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque ligne → galerie Styles → Titre 2.', test:()=> h2Test('Introduction')() && h2Test('L\'entreprise')() && h2Test('Bilan')(), targets:['.style-card[data-block="h2"]'] },
      { num:4, txt:'<b>Justifier</b> le paragraphe d\'introduction et lui appliquer un <b>interligne de 1,5</b>', hint:'Cliquez dans le paragraphe → ☰☰, puis menu ⇅ → 1,5.', test:()=> hasAlign('semaine de découverte','justify') && lineSpacingTest('semaine de découverte','1.5')(), targets:['#btnAlignJustify','select[onchange="setLineHeight(this)"]'] },
      { num:5, txt:'« 1985 » en <b>gras</b> <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('1985',true), targets:['#btnBold','#textColorButton'] },
      { num:6, txt:'Les activités observées en <b>liste numérotée</b> (4)', hint:'Sélectionnez les 4 lignes puis 1≡.', test:listAfterTextTest('Les activités observées','ol',4), targets:['#btnNumberList'] },
      { num:7, txt:'Les points forts en <b>liste à puces</b> (3)', hint:'Sélectionnez les 3 lignes puis •≡.', test:listAfterTextTest('Points forts','ul',3), targets:['#btnBulletList'] },
      { num:11, txt:'Sources <b>alignées à droite</b> et en <i>italique</i>', hint:'Sélection → <i>I</i>, puis ˲☰.', test:()=> hasAlign('Sources','right') && hasFormatted('entretien avec',['I','EM']), targets:['#btnAlignRight','#btnItalic'] },
      { num:12, txt:'Ajouter votre nom dans l\'<b>en-tête</b> du document', hint:'Double-cliquez sur la zone d\'en-tête (tout en haut de la page), tapez votre nom, puis cliquez dans le document.', test:()=> typeof headerCustomized === 'function' && headerCustomized(), targets:['.page-header-band'] },
    ],
    model:`<h1 style="text-align:center">Rapport de stage</h1><p style="text-align:center"><i>Stage d'observation - Menuiserie Dubois</i></p><h2>Introduction</h2><p style="text-align:justify;line-height:1.5">Du 3 au 7 novembre 2025, j'ai effectué un stage d'observation au sein de la menuiserie Dubois. Ce rapport présente l'entreprise, les activités observées et le bilan de cette semaine de découverte.</p><h2>L'entreprise</h2><p>La menuiserie Dubois est une entreprise familiale fondée en <b><span style="color:red">1985</span></b>. Elle compte douze employés et réalise des meubles sur mesure.</p><p>Les activités observées :</p><ol><li>Découpe et assemblage du bois</li><li>Ponçage et finitions</li><li>Livraison chez les clients</li><li>Accueil des fournisseurs</li></ol><p>Points forts du stage :</p><ul><li>Équipe accueillante</li><li>Travail varié</li><li>Découverte des machines professionnelles</li></ul><p>Le planning de ma semaine : Lundi (Atelier le matin, Découpe l'après-midi), Mardi (Atelier le matin, Ponçage l'après-midi).</p><h2>Bilan</h2><p>Ce stage m'a permis de découvrir le métier de menuisier. La précision et la patience sont essentielles.</p><hr><p style="text-align:right"><i>Sources : entretien avec M. Dubois, documentation de l'entreprise.</i></p>`
  },
  {
    name:'Le bilan de stage',
    text:`Bilan de stage

Synthèse de fin de stage - Menuiserie Dubois

Ce bilan résume les compétences acquises durant la semaine de stage.

Compétences acquises :

Appréciation du tuteur :

Le tuteur recommande la poursuite de cette expérience dans le domaine du bois.`,
    consignes:[
      { num:1, txt:'Titre « Bilan de stage » en <b>gras</b> et <b>centré</b>', hint:'Sélection → <b>G</b>, puis ≡.', test:()=> hasFormatted('Bilan de stage',['B','STRONG']) && hasAlign('Bilan de stage','center'), targets:['#btnBold','#btnAlignCenter'] },
      { num:2, txt:'Sous-titre en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('Synthèse de fin de stage',['I','EM']) && hasAlign('Synthèse de fin de stage','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:6, txt:'<u>Souligner</u> « recommande la poursuite »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('recommande la poursuite',['U']), targets:['#btnUnderline'] },
      { num:7, txt:'Aligner la phrase du tuteur <b>à droite</b>', hint:'Cliquez dans la phrase du tuteur puis sur ⇥.', test:alignTest('Le tuteur recommande','right'), targets:['#btnAlignRight'] },
    ],
    model:`<p style="text-align:center"><b>Bilan de stage</b></p><p style="text-align:center"><i>Synthèse de fin de stage - Menuiserie Dubois</i></p><p>Ce bilan résume les compétences acquises durant la semaine de stage.</p><p>Compétences acquises :</p><ul><li><b>Sécurité</b> : Maîtrisée</li><li><b>Autonomie</b> : En progression</li></ul><p>Appréciation du tuteur :</p><p style="text-align:right">Le tuteur <u>recommande la poursuite</u> de cette expérience dans le domaine du bois.</p>`
  },
  {
    name:'La brochure du voyage scolaire',
    text:`Voyage scolaire à Rome

Séjour pédagogique du 12 au 16 octobre 2026

Le voyage scolaire à Rome permettra aux élèves de découvrir l'histoire antique et la culture italienne à travers des visites guidées et des ateliers.

Programme des visites :
Colisée et Forum romain
Musées du Vatican
Fontaine de Trevi
Panthéon

Consignes de voyage :
Apporter une pièce d'identité valide
Prévoir des chaussures de marche confortables
Respecter les horaires de rendez-vous

Le prix du voyage est de 450 euros par élève, transport et hébergement inclus.

Attention : les inscriptions doivent être rendues avant le 5 septembre 2026 avec l'autorisation parentale signée.

Détails pratiques :

Merci de vérifier que votre passeport ou carte d'identité est valide au moins 6 mois après la date de retour.

Organisation : Équipe pédagogique du lycée`,
    consignes:[
      { num:1, txt:'Titre en style <b>« Titre 1 »</b> et <b>centré</b>', hint:'Cliquez dans le titre → Styles → Titre 1, puis ≡.', test:()=> h1Test('Rome')() && hasAlign('Voyage scolaire à Rome','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter'] },
      { num:2, txt:'Sous-titre en <i>italique</i> et <b>centré</b>', hint:'Sélection → <i>I</i>, puis ≡.', test:()=> hasFormatted('Séjour pédagogique',['I','EM']) && hasAlign('Séjour pédagogique','center'), targets:['#btnItalic','#btnAlignCenter'] },
      { num:3, txt:'Les 4 visites du programme en <b>liste numérotée</b>', hint:'Sélectionnez les 4 lignes puis 1≡.', test:listAfterTextTest('Programme des visites','ol',4), targets:['#btnNumberList'] },
      { num:4, txt:'Les 3 consignes de voyage en <b>liste à puces</b>', hint:'Sélectionnez les 3 lignes puis •≡.', test:listAfterTextTest('Consignes de voyage','ul',3), targets:['#btnBulletList'] },
      { num:5, txt:'« 450 euros par élève » en <b>gras</b> <span style="color:green">vert</span>', hint:'Sélection → <b>G</b> → vert.', test:colorTest('450 euros',true,'green'), targets:['#btnBold','#textColorButton'] },
      { num:6, txt:'<b>Surligner</b> la phrase « Attention : les inscriptions... »', hint:H.select+'cliquez sur le 2e carré de couleur.', test:highlightTest('inscriptions doivent'), targets:['#highlightColorButton'] },
      { num:9, txt:'« Organisation : Équipe pédagogique du lycée » <b>alignée à droite</b>', hint:'Cliquez dans la ligne puis sur ⇥.', test:alignTest('Équipe pédagogique','right'), targets:['#btnAlignRight'] },
    ],
    model:`<h1 style="text-align:center">Voyage scolaire à Rome</h1><p style="text-align:center"><i>Séjour pédagogique du 12 au 16 octobre 2026</i></p><p>Le voyage scolaire à Rome permettra aux élèves de découvrir l'histoire antique et la culture italienne à travers des visites guidées et des ateliers.</p><p>Programme des visites :</p><ol><li>Colisée et Forum romain</li><li>Musées du Vatican</li><li>Fontaine de Trevi</li><li>Panthéon</li></ol><p>Consignes de voyage :</p><ul><li>Apporter une pièce d'identité valide</li><li>Prévoir des chaussures de marche confortables</li><li>Respecter les horaires de rendez-vous</li></ul><p>Le prix du voyage est de <b><span style="color:green">450 euros par élève</span></b>, transport et hébergement inclus.</p><p><span style="background-color:yellow">Attention : les inscriptions doivent être rendues avant le 5 septembre 2026 avec l'autorisation parentale signée.</span></p><p>Détails pratiques : Transport (Car + avion), Hébergement (Auberge de jeunesse).</p><p>Merci de vérifier que votre passeport ou carte d'identité est valide au moins 6 mois après la date de retour.</p><hr><p style="text-align:right">Organisation : Équipe pédagogique du lycée</p>`
  },
  {
    name:'L\'offre d\'emploi et présentation',
    text:`Nous recrutons : Chef de projet digital

Présentation du poste

Nous recherchons un(e) chef de projet digital dynamique et motivé(e) pour piloter nos projets de transformation digitale.

Envergure du poste

• Pilotage de projets digitaux de petite à moyenne envergure (3 à 12 mois)
• Gestion de budgets (50 000 à 200 000 euros)
• Coordination d'équipes pluridisciplinaires (5 à 8 personnes)
• Suivi des livrables et des délais

Responsabilités principales

Planification et suivi de projets
Coordination avec les clients et les équipes internes
Reporting mensuel auprès de la direction
Gestion des risques et des problèmes
Mise à jour de la documentation et des procédures

Profil recherché

Diplôme bac+4 minimum en informatique, gestion de projet ou domaine similaire
3 à 5 ans d'expérience en gestion de projet
Excellente maîtrise de l'anglais (oral et écrit)
Connaissances en outils de gestion de projet (Jira, Monday.com, Asana)
Qualités requises : rigueur, organisation, leadership

Rémunération et avantages

Salaire : 35 000 à 42 000 euros brut annuel
Tickets restaurant
Chèques vacances
Mutuelle santé premium
Télétravail partiel (2 jours par semaine)

Procédure de candidature

Envoyez votre CV et votre lettre de motivation à recruitment@company.fr avant le 15 septembre 2026.

Contacts

Responsable RH : Marie Durand
Tel : 04 92 56 78 90
Email : m.durand@company.fr

Adresse du siège
42 rue des Innovateurs
06000 Nice
France`,
    consignes:[
      { num:1, txt:'Titre principal en <b>« Titre 1 »</b>, <b>centré</b>, en <b>gras</b>', hint:'Cliquez → Styles → Titre 1 → <b>G</b> → ≡.', test:()=> h1Test('Chef de projet')() && hasAlign('Chef de projet','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter','#btnBold'] },
      { num:2, txt:'Toutes les sections (Présentation, Envergure, Responsabilités, Profil, Rémunération, etc.) en style <b>« Titre 2 »</b>', hint:'Cliquez dans chaque titre → Styles → Titre 2.', test:()=> h2Test('Présentation')() && h2Test('Envergure')() && h2Test('Profil recherché')() && h2Test('Rémunération')(), targets:['.style-card[data-block="h2"]'] },
      { num:3, txt:'Tous les puces (Envergure et Responsabilités) en <b>listes à puces</b>', hint:'Sélectionnez les lignes commençant par • → •≡.', test:()=> { const uls = editor.querySelectorAll('ul'); return uls.length >= 2; }, targets:['#btnBulletList'] },
      { num:4, txt:'Profil recherché en <b>liste à puces</b> (5 lignes)', hint:'Sélectionnez les 5 items → •≡.', test:listAfterTextTest('Profil recherché','ul',5), targets:['#btnBulletList'] },
      { num:5, txt:'Avantages en <b>liste à puces</b> (5 lignes)', hint:'Sélectionnez → •≡.', test:listAfterTextTest('Rémunération et avantages','ul',5), targets:['#btnBulletList'] },
      { num:6, txt:'« 35 000 à 42 000 euros » en <b>gras</b> <span style="color:green">vert</span>', hint:'Sélection → <b>G</b> → vert.', test:colorTest('35 000',false,'green'), targets:['#btnBold','#textColorButton'] },
      { num:7, txt:'« Avant le 15 septembre 2026 » en <b>gras</b> <span style="color:red">rouge</span>', hint:'Sélection → <b>G</b> → rouge.', test:colorTest('15 septembre',false), targets:['#btnBold','#textColorButton'] },
      { num:8, txt:'« 3 à 5 ans » et « Excellente maîtrise » en <u>souligné</u>', hint:'Sélection → <u>S</u>.', test:()=> fmtTest('3 à 5 ans',['U'])() && fmtTest('Excellente',['U'])(), targets:['#btnUnderline'] },
      { num:11, txt:'« Procédure de candidature » en style <b>« Titre 2 »</b> et <span style="color:#e53935">rouge</span>', hint:'Cliquez → Styles → Titre 2 → couleur rouge.', test:()=> h2Test('Procédure')(), targets:['.style-card[data-block="h2"]','#textColorButton'] },
    ],
    model:`<h1 style="text-align:center"><b>Nous recrutons : Chef de projet digital</b></h1><h2>Présentation du poste</h2><p>Nous recherchons un(e) chef de projet digital dynamique et motivé(e) pour piloter nos projets de transformation digitale.</p><h2>Envergure du poste</h2><ul><li>Pilotage de projets digitaux de petite à moyenne envergure (3 à 12 mois)</li><li>Gestion de budgets (50 000 à 200 000 euros)</li><li>Coordination d'équipes pluridisciplinaires (5 à 8 personnes)</li><li>Suivi des livrables et des délais</li></ul><h2>Responsabilités principales</h2><ul><li>Planification et suivi de projets</li><li>Coordination avec les clients et les équipes internes</li><li>Reporting mensuel auprès de la direction</li><li>Gestion des risques et des problèmes</li><li>Mise à jour de la documentation et des procédures</li></ul><h2>Profil recherché</h2><ul><li>Diplôme bac+4 minimum en informatique, gestion de projet ou domaine similaire</li><li><u>3 à 5 ans d'expérience</u> en gestion de projet</li><li><u>Excellente maîtrise</u> de l'anglais (oral et écrit)</li><li>Connaissances en outils de gestion de projet (Jira, Monday.com, Asana)</li><li>Qualités requises : rigueur, organisation, leadership</li></ul><h2>Rémunération et avantages</h2><ul><li>Salaire : <b><span style="color:green">35 000 à 42 000 euros</span></b> brut annuel</li><li>Tickets restaurant</li><li>Chèques vacances</li><li>Mutuelle santé premium</li><li>Télétravail partiel (2 jours par semaine)</li></ul><p><b>Salaire annuel :</b> 35k-42k brut | <b>Télétravail :</b> 2 jours/semaine</p><h2 style="color:#e53935">Procédure de candidature</h2><p>Envoyez votre CV et votre lettre de motivation à recruitment@company.fr <b><span style="color:red">avant le 15 septembre 2026</span></b>.</p><hr><h2>Contacts</h2><p><b>Responsable RH :</b> Marie Durand<br><b>Tel :</b> 04 92 56 78 90<br><b>Email :</b> m.durand@company.fr</p><p><b>Adresse du siège</b><br>42 rue des Innovateurs<br>06000 Nice<br>France</p>`
  },
  {
    name:'Le guide scientifique — Variété avancée',
    text:`Les Découvertes de la Science Moderne

Formules et équations fondamentales

La vitesse de la lumière est c = 3.10^8 m/s.

L'eau se compose de H2O (deux atomes d'hydrogène et un atome d'oxyde).

Équation de réaction :
2H2 + O2 → 2H2O

Principes importants :
La relativité générale selon Einstein
La mécanique quantique
La thermodynamique classique

Copyright © 2026 Tous droits réservés™
Version 1.0 - Réserve de confidentialité`,
    consignes:[
      { num:1, txt:'Titre principal en <b>« Titre 1 »</b> centré', hint:'Cliquez → Styles → Titre 1 → ≡.', test:()=> h1Test('Découvertes')() && hasAlign('Découvertes','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter'] },
      { num:2, txt:'Sections (Formules, Principes, etc.) en <b>« Titre 2 »</b>', hint:'Cliquez dans chaque section → Styles → Titre 2.', test:()=> h2Test('Formules')() && h2Test('Principes')(), targets:['.style-card[data-block="h2"]'] },
      { num:3, txt:'Mettre « vitesse de la lumière » en <b>gras italique</b> (cumul)', hint:'Sélection → <b>G</b> puis <i>I</i>.', test:()=> hasFormatted('vitesse de la lumière',['B','STRONG']) && hasFormatted('vitesse de la lumière',['I','EM']), targets:['#btnBold','#btnItalic'] },
      { num:4, txt:'Exposant : mettre le « 8 » de « 3.10<sup>8</sup> » en <b>exposant</b>', hint:'Sélectionnez juste le chiffre 8 → bouton x² (groupe Police) ou Ctrl+Maj+=.', test:superscriptTest('8'), targets:['#btnSuperscript'] },
      { num:5, txt:'Indice : mettre les « 2 » de « H2O » en <b>indice</b>', hint:'Sélectionnez juste le chiffre 2 après le H → bouton x₂ (groupe Police) ou Ctrl+=.', test:subscriptTest('2'), targets:['#btnSubscript'] },
      { num:6, txt:'Principes en <b>liste numérotée</b>', hint:'Sélectionnez les 3 principes → 1≡.', test:listAfterTextTest('Principes','ol',3), targets:['#btnNumberList'] },
      { num:7, txt:'« Einstein » en <b>gras bleu</b>', hint:'Sélection → <b>G</b> → bleu.', test:()=> hasFormatted('Einstein',['B','STRONG']) && checkColor('Einstein',false,'blue'), targets:['#btnBold','#textColorButton'] },
      { num:8, txt:'Copier l\'équation « 2H2 + O2 → 2H2O » et coller une seconde copie juste après', hint:'Sélection → Ctrl+C → cliquez après l\'équation → Ctrl+V.', test:()=> (editor.textContent.match(/2H2\s*\+\s*O2\s*→\s*2H2O/g)||[]).length >= 2, targets:['button[onclick="docCopy()"]','button[onclick="pasteFromClipboard()"]'] },
      { num:9, txt:'Surligner « Réserve de confidentialité » en <span style="background:#ffff00">jaune</span>', hint:'Sélection → surligneur → jaune.', test:highlightTest('confidentialité'), targets:['#highlightColorButton'] },
      { num:10, txt:'« ™ » et « © » visibles (symboles spéciaux OK)', hint:'Les symboles peuvent rester tels quels.', test:()=> editor.textContent.includes('©') && editor.textContent.includes('™'), targets:[] },
    ],
    model:`<h1 style="text-align:center">Les Découvertes de la Science Moderne</h1><h2>Formules et équations fondamentales</h2><p>La <b><i>vitesse de la lumière</i></b> est c = 3.10<sup>8</sup> m/s.</p><p>L'eau se compose de H<sub>2</sub>O (deux atomes d'hydrogène et un atome d'oxyde).</p><p>Équation de réaction :<br>2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O<br>2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O</p><h2>Principes importants</h2><ol><li>La relativité générale selon <b><span style="color:#4472c4">Einstein</span></b></li><li>La mécanique quantique</li><li>La thermodynamique classique</li></ol><p>Copyright © 2026 Tous droits réservés<span style="font-weight:bold">™</span></p><p>Version 1.0 - <span style="background-color:yellow">Réserve de confidentialité</span></p>`
  },
  {
    name:'Le contrat de location',
    text:`Contrat de location

Entre les soussignés M. Bernard Petit (bailleur) et Mme Julie Aumont (locataire), il est convenu ce qui suit.

Article 1 - Objet du contrat

Le présent contrat a pour objet la location d'un appartement de type T3 situé au 8 rue des Lilas, 69003 Lyon, à usage exclusif d'habitation principale.

Article 2 - Durée

Le présent contrat est conclu pour une durée de trois ans à compter du 1er septembre 2026, renouvelable par tacite reconduction.

Article 3 - Loyer et charges

Le loyer mensuel est fixé à 850 euros, charges comprises. Le dépôt de garantie s'élève à un mois de loyer, soit 850 euros.

Article 4 - Obligations du locataire

Le locataire s'engage à payer le loyer chaque mois avant le 5, à entretenir le logement en bon état et à souscrire une assurance habitation.

Article 5 - Obligations du bailleur

Le bailleur s'engage à délivrer un logement décent et à réaliser les réparations qui lui incombent.

Fait à Lyon, le 20 juillet 2026, en deux exemplaires.

Signature du bailleur                    Signature du locataire`,
    consignes:[
      { num:1, txt:'Le titre du contrat en style <b>« Titre 1 »</b>, <b>centré</b> ET en <b>majuscules</b> (retapez-le en majuscules)', hint:'Cliquez → Styles → Titre 1 → ≡ → retapez « CONTRAT DE LOCATION ».', test:()=> h1Test('CONTRAT DE LOCATION')() && hasAlign('CONTRAT DE LOCATION','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter'] },
      { num:2, txt:'Tous les titres d\'article (« Article 1 - Objet... », etc.) en <b>gras</b> ET style <b>« Titre 2 »</b>', hint:'Sélectionnez chaque titre d\'article → Styles → Titre 2 → <b>G</b>.', test:()=> h2Test('Article 1')() && h2Test('Article 2')() && hasFormatted('Article 1',['B','STRONG']), targets:['.style-card[data-block="h2"]','#btnBold'] },
      { num:3, txt:'<b>Indenter</b> le corps de l\'article 1 (retrait gauche) pour distinguer les clauses', hint:'Cliquez dans le paragraphe de l\'article 1 → augmenter le retrait gauche.', test:indentTest('Le présent contrat a pour objet','left',20), targets:['button[onclick="cmd(\'indent\')"]'] },
      { num:4, txt:'<b>Surligner</b> le montant du loyer « 850 euros »', hint:H.select+'cliquez sur le 2e carré de couleur (surlignage).', test:highlightTest('850 euros'), targets:['#highlightColorButton'] },
      { num:5, txt:'<b>Justifier</b> le texte de l\'article 4 (obligations du locataire)', hint:'Cliquez dans le paragraphe → ☰☰ (Justifier).', test:alignTest('Le locataire s\'engage','justify'), targets:['#btnAlignJustify'] },
      { num:6, txt:'« trois ans » ET « 1er septembre 2026 » en <u>souligné</u> ET en <b>gras</b> (durée du bail à ne pas manquer)', hint:'Sélection → <u>S</u> → <b>G</b>.', test:()=> hasFormatted('trois ans',['U']) && hasFormatted('trois ans',['B','STRONG']), targets:['#btnUnderline','#btnBold'] },
      { num:7, txt:'Le bloc de signatures <b>aligné à droite</b>', hint:'Cliquez dans la ligne des signatures → ⇥.', test:alignTest('Signature du bailleur','right'), targets:['#btnAlignRight'] },
      { num:8, txt:'La date et le lieu de signature (« Fait à Lyon... ») en <i>italique</i>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('Fait à Lyon',['I','EM']), targets:['#btnItalic'] },
    ],
    model:`<h1 style="text-align:center">CONTRAT DE LOCATION</h1><p>Entre les soussignés M. Bernard Petit (bailleur) et Mme Julie Aumont (locataire), il est convenu ce qui suit.</p><h2><b>Article 1 - Objet du contrat</b></h2><p style="margin-left:40px">Le présent contrat a pour objet la location d'un appartement de type T3 situé au 8 rue des Lilas, 69003 Lyon, à usage exclusif d'habitation principale.</p><h2><b>Article 2 - Durée</b></h2><p>Le présent contrat est conclu pour une durée de <b><u>trois ans</u></b> à compter du <b><u>1er septembre 2026</u></b>, renouvelable par tacite reconduction.</p><h2><b>Article 3 - Loyer et charges</b></h2><p>Le loyer mensuel est fixé à <span style="background-color:yellow">850 euros</span>, charges comprises. Le dépôt de garantie s'élève à un mois de loyer, soit <span style="background-color:yellow">850 euros</span>.</p><h2><b>Article 4 - Obligations du locataire</b></h2><p style="text-align:justify">Le locataire s'engage à payer le loyer chaque mois avant le 5, à entretenir le logement en bon état et à souscrire une assurance habitation.</p><h2><b>Article 5 - Obligations du bailleur</b></h2><p>Le bailleur s'engage à délivrer un logement décent et à réaliser les réparations qui lui incombent.</p><p><i>Fait à Lyon, le 20 juillet 2026, en deux exemplaires.</i></p><p style="text-align:right">Signature du bailleur&emsp;&emsp;&emsp;&emsp;Signature du locataire</p>`
  },
  {
    name:'Le devis commercial',
    text:`Devis commercial n° DC-2026-0473

Établi le 12 juillet 2026 pour : Société Artémis SARL

Objet : Aménagement de bureaux

Détail des prestations :

Poste 1 : Mobilier de bureau - Prix unitaire 320 euros - Quantité 6 - Total 1920 euros
Poste 2 : Cloisons amovibles - Prix unitaire 480 euros - Quantité 4 - Total 1920 euros
Poste 3 : Installation électrique - Prix unitaire 150 euros - Quantité 8 - Total 1200 euros
Poste 4 : Peinture et finitions - Prix unitaire 25 euros - Quantité 60 - Total 1500 euros

Sous-total : 6540 euros

Remise commerciale de bienvenue : -5% soit -327 euros.

Total TTC : 6213 euros

Conditions : ce devis est valable 30 jours à compter de sa date d'émission. Un acompte de 30% est demandé à la commande.

Merci de votre confiance.

L'entreprise Artisans Réunis`,
    consignes:[
      { num:1, txt:'Le titre du devis en <b>« Titre 1 »</b> ET <b>centré</b>', hint:'Cliquez → Styles → Titre 1 → ≡.', test:()=> h1Test('Devis commercial')() && hasAlign('Devis commercial','center'), targets:['.style-card[data-block="h1"]','#btnAlignCenter'] },
      { num:2, txt:'Tous les prix unitaires (320, 480, 150, 25 euros) en <i>italique</i> (formatage cohérent sur toute la ligne de prix)', hint:'Sélectionnez chaque « Prix unitaire... » → <i>I</i>.', test:()=> fmtTest('320 euros',['I','EM'])() && fmtTest('480 euros',['I','EM'])(), targets:['#btnItalic'] },
      { num:3, txt:'Le « Total TTC : 6213 euros » en <b>gras</b> ET en <span style="color:red">rouge</span> ET taille <b>16 minimum</b> (triple mise en avant du montant final)', hint:'Sélection → <b>G</b> → rouge → taille 16.', test:()=> colorTest('6213 euros',true)() && sizeAtLeastTest('6213 euros', 21)(), targets:['#btnBold','#textColorButton','#fontSizeSelect'] },
      { num:4, txt:'<b>Surligner</b> la remise commerciale « -5% soit -327 euros »', hint:H.select+'cliquez sur le 2e carré de couleur (surlignage).', test:highlightTest('-327 euros'), targets:['#highlightColorButton'] },
      { num:5, txt:'Aligner à <b>droite</b> tous les montants « Total » de chaque poste (1920, 1920, 1200, 1500 euros)', hint:'Sélectionnez chaque ligne « Total... » → ⇥.', test:alignTest('Total 1920 euros','right'), targets:['#btnAlignRight'] },
      { num:6, txt:'Appliquer un <b>interligne de 1,5</b> au paragraphe des conditions (lisibilité professionnelle)', hint:'Cliquez dans le paragraphe « Conditions : » → menu ⇅ → 1,5.', test:lineSpacingTest('ce devis est valable','1.5'), targets:['select[onchange="setLineHeight(this)"]'] },
      { num:7, txt:'<u>Souligner</u> « acompte de 30% »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('acompte de 30%',['U']), targets:['#btnUnderline'] },
      { num:8, txt:'« Merci de votre confiance. » <b>centré</b> et en <i>italique</i>', hint:'Sélection → <i>I</i> → ≡.', test:()=> hasAlign('Merci de votre confiance','center') && hasFormatted('Merci de votre confiance',['I','EM']), targets:['#btnAlignCenter','#btnItalic'] },
    ],
    model:`<h1 style="text-align:center">Devis commercial n° DC-2026-0473</h1><p>Établi le 12 juillet 2026 pour : Société Artémis SARL</p><p>Objet : Aménagement de bureaux</p><p>Détail des prestations :</p><p>Poste 1 : Mobilier de bureau - <i>Prix unitaire 320 euros</i> - Quantité 6 - <span style="text-align:right;display:block">Total 1920 euros</span></p><p style="text-align:right">Poste 1 : Mobilier de bureau - <i>Prix unitaire 320 euros</i> - Quantité 6 - Total 1920 euros</p><p style="text-align:right">Poste 2 : Cloisons amovibles - <i>Prix unitaire 480 euros</i> - Quantité 4 - Total 1920 euros</p><p style="text-align:right">Poste 3 : Installation électrique - <i>Prix unitaire 150 euros</i> - Quantité 8 - Total 1200 euros</p><p style="text-align:right">Poste 4 : Peinture et finitions - <i>Prix unitaire 25 euros</i> - Quantité 60 - Total 1500 euros</p><p>Sous-total : 6540 euros</p><p><span style="background-color:yellow">Remise commerciale de bienvenue : -5% soit -327 euros.</span></p><p><b><span style="color:red;font-size:16pt">Total TTC : 6213 euros</span></b></p><p style="line-height:1.5">Conditions : ce devis est valable 30 jours à compter de sa date d'émission. Un <u>acompte de 30%</u> est demandé à la commande.</p><p style="text-align:center"><i>Merci de votre confiance.</i></p><p>L'entreprise Artisans Réunis</p>`
  }
];
