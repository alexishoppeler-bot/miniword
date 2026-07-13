/* ================= EXERCICES - NIVEAU DEBUTANT ================= */
const EXERCISES_DEBUTANT = [
  {
    name:'Premiers pas dans Word',
    text:`Mon premier document

Bonjour et bienvenue dans Word !

Pour commencer en douceur, entraîne-toi avec les outils les plus utilisés : le gras, le centrage et la couleur.

Une fois ces exercices terminés, tu sauras déjà mettre en valeur un titre comme un vrai pro.

Bon courage et amuse-toi bien !`,
    consignes:[
      { num:1, txt:'Mettre le titre « Mon premier document » <b>en gras</b>', hint:H.select+'cliquez sur <b>G</b> (ou Ctrl+B).', test:fmtTest('Mon premier document',['B','STRONG']), targets:['#btnBold'] },
      { num:2, txt:'<b>Centrer</b> le titre', hint:'Cliquez dans la ligne du titre, puis sur ≡ (groupe Paragraphe).', test:alignTest('Mon premier document','center'), targets:['#btnAlignCenter'] },
      { num:3, txt:'Mettre le titre en <span style="color:#4472c4"><b>bleu</b></span>', hint:H.select+'couleur → bleu (2e carré).', test:colorTest('Mon premier', false, 'blue'), targets:['#textColorButton'] },
      { num:4, txt:'Mettre le titre en <b>taille 16 au minimum</b>', hint:H.select+'taille de police → 16 (ou plus).', test:sizeAtLeastTest('Mon premier document', 21), targets:['#fontSizeSelect'] },
      { num:5, txt:'Mettre <i>« comme un vrai pro »</i> en <b>italique</b>', hint:H.select+'cliquez sur <i>I</i> (ou Ctrl+I).', test:fmtTest('comme un vrai pro',['I','EM']), targets:['#btnItalic'] },
      { num:6, txt:'Mettre « Bon courage et amuse-toi bien ! » en <span style="color:red"><b>rouge</b></span>', hint:H.select+'choisissez le rouge avec le 1er carré de couleur.', test:colorTest('Bon courage',false), targets:['#textColorButton'] },
    ],
    model:`<p style="text-align:center"><span style="font-size:16pt"><b><span style="color:#4472c4">Mon premier document</span></b></span></p><p>Bonjour et bienvenue dans Word !</p><p>Pour commencer en douceur, entraîne-toi avec les outils les plus utilisés : le gras, le centrage et la couleur.</p><p>Une fois ces exercices terminés, tu sauras déjà mettre en valeur un titre <i>comme un vrai pro</i>.</p><p><span style="color:red">Bon courage et amuse-toi bien !</span></p>`
  },
  {
    name:'Mon animal préféré',
    text:`Mon animal préféré

Le chat est un animal domestique très apprécié.

Il est indépendant, joueur et affectueux.

Le chat dort en moyenne quinze heures par jour.

C'est vraiment un champion de la sieste !

Il existe des centaines de races différentes dans le monde entier.

Adopter un chat est une belle aventure pleine de tendresse.`,
    consignes:[
      { num:1, txt:'Mettre le titre <b>en gras</b>', hint:H.select+'cliquez sur <b>G</b> (ou Ctrl+B).', test:fmtTest('Mon animal',['B','STRONG']), targets:['#btnBold'] },
      { num:2, txt:'<b>Centrer</b> le titre', hint:'Cliquez dans la ligne du titre, puis sur ≡ (groupe Paragraphe).', test:alignTest('Mon animal','center'), targets:['#btnAlignCenter'] },
      { num:3, txt:'Mettre <i>« indépendant, joueur et affectueux »</i> en <b>italique</b>', hint:H.select+'cliquez sur <i>I</i> (ou Ctrl+I).', test:fmtTest('indépendant',['I','EM']), targets:['#btnItalic'] },
      { num:4, txt:'<u>Souligner</u> « quinze heures par jour »', hint:H.select+'cliquez sur <u>S</u> (ou Ctrl+U).', test:fmtTest('quinze heures',['U']), targets:['#btnUnderline'] },
      { num:5, txt:'Mettre « champion de la sieste » en <span style="color:red"><b>rouge</b></span>', hint:H.select+'choisissez le rouge avec le 1er carré de couleur.', test:colorTest('champion',false), targets:['#textColorButton'] },
      { num:6, txt:'Agrandir le titre : taille <b>18 au minimum</b>', hint:H.select+'choisissez 18 (ou plus) dans la taille de police (groupe Police).', test:sizeAtLeastTest('Mon animal', 23), targets:['#fontSizeSelect'] },
      { num:7, txt:'Surligner « domestique » en <span style="background:#ffff00"><b>jaune</b></span>', hint:H.select+'outil surlignage → jaune.', test:highlightTest('domestique'), targets:['#highlightColorButton'] },
      { num:8, txt:'Mettre « champion de la sieste » en <b>gras ET rouge</b> (cumul)', hint:H.select+'gras (Ctrl+B), puis rouge.', test:colorTest('champion',true), targets:['#btnBold','#textColorButton'] },
      { num:9, txt:'Mettre « centaines de races différentes » en <i>italique</i>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('centaines de races',['I','EM']), targets:['#btnItalic'] },
      { num:10, txt:'<u>Souligner</u> « belle aventure pleine de tendresse »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('belle aventure',['U']), targets:['#btnUnderline'] },
    ],
    model:`<p style="text-align:center"><span style="font-size:18pt"><b>Mon animal préféré</b></span></p><p>Le chat est un animal <span style="background-color:yellow">domestique</span> très apprécié.</p><p>Il est <i>indépendant, joueur et affectueux</i>.</p><p>Le chat dort en moyenne <u>quinze heures par jour</u>.</p><p>C'est vraiment un <b><span style="color:red">champion de la sieste</span></b> !</p><p>Il existe des <i>centaines de races différentes</i> dans le monde entier.</p><p>Adopter un chat est une <u>belle aventure pleine de tendresse</u>.</p>`
  },
  {
    name:'L\'invitation d\'anniversaire',
    text:`Invitation

Tu es invité à mon anniversaire !

Ce sera le samedi 20 juin à 15 heures, chez moi.

Il y aura un gâteau au chocolat et plein de jeux.

N'oublie pas d'apporter ton maillot de bain pour la piscine !

Réponds-moi vite !`,
    consignes:[
      { num:1, txt:'Mettre le titre « Invitation » <b>en gras</b>', hint:H.select+'cliquez sur <b>G</b>.', test:fmtTest('Invitation',['B','STRONG']), targets:['#btnBold'] },
      { num:2, txt:'<b>Centrer</b> le titre', hint:'Cliquez dans la ligne du titre puis sur ≡.', test:alignTest('Invitation','center'), targets:['#btnAlignCenter'] },
      { num:3, txt:'<u>Souligner</u> « samedi 20 juin à 15 heures »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('samedi 20 juin',['U']), targets:['#btnUnderline'] },
      { num:4, txt:'Mettre « gâteau au chocolat » en <i>italique</i>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('gâteau au chocolat',['I','EM']), targets:['#btnItalic'] },
      { num:5, txt:'Mettre « Réponds-moi vite ! » en <span style="color:red"><b>rouge</b></span>', hint:H.select+'choisissez le rouge avec le 1er carré de couleur.', test:colorTest('Réponds-moi',false), targets:['#textColorButton'] },
      { num:6, txt:'Surligner « maillot de bain » en <span style="background:#ffff00"><b>jaune</b></span>', hint:H.select+'outil surlignage → jaune.', test:highlightTest('maillot de bain'), targets:['#highlightColorButton'] },
      { num:7, txt:'Mettre le titre en <b>taille 18 au minimum</b>', hint:H.select+'taille de police → 18 (ou plus).', test:sizeAtLeastTest('Invitation', 23), targets:['#fontSizeSelect'] },
    ],
    model:`<p style="text-align:center"><span style="font-size:18pt"><b>Invitation</b></span></p><p>Tu es invité à mon anniversaire !</p><p>Ce sera le <u>samedi 20 juin à 15 heures</u>, chez moi.</p><p>Il y aura un <i>gâteau au chocolat</i> et plein de jeux.</p><p>N'oublie pas d'apporter ton <span style="background-color:yellow">maillot de bain</span> pour la piscine !</p><p><span style="color:red">Réponds-moi vite !</span></p>`
  },
  {
    name:'Le football',
    text:`Le football

Le football est le sport le plus populaire du monde.

Il se joue à onze contre onze avec un ballon rond.

Un match dure quatre-vingt-dix minutes.

Les règles de base :
Onze joueurs par équipe
Un seul ballon
Un arbitre sur le terrain

Ce sport se pratique dans presque tous les pays du monde.

Vive le football !`,
    consignes:[
      { num:1, txt:'Mettre le titre <b>en gras</b>', hint:H.select+'cliquez sur <b>G</b>.', test:fmtTest('Le football',['B','STRONG']), targets:['#btnBold'] },
      { num:2, txt:'<b>Centrer</b> le titre', hint:'Cliquez dans la ligne du titre puis sur ≡.', test:alignTest('Le football','center'), targets:['#btnAlignCenter'] },
      { num:3, txt:'<b>Surligner</b> « le sport le plus populaire du monde »', hint:H.select+'cliquez sur le 2e carré de couleur (surlignage jaune).', test:highlightTest('populaire'), targets:['#highlightColorButton'] },
      { num:4, txt:'Mettre « onze contre onze » en <i>italique</i>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('onze contre onze',['I','EM']), targets:['#btnItalic'] },
      { num:5, txt:'<u>Souligner</u> « quatre-vingt-dix minutes »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('quatre-vingt-dix',['U']), targets:['#btnUnderline'] },
      { num:6, txt:'Transformer les 3 règles de base en <b>liste numérotée</b>', hint:'Sélectionnez les 3 lignes puis cliquez sur 1≡ (à côté du bouton •≡).', test:listAfterTextTest('Les règles de base','ol',3), targets:['#btnNumberList'] },
      { num:7, txt:'Mettre « Vive le football ! » en <span style="color:red">rouge</span> et <b>centré</b>', hint:'Sélection → rouge, puis ≡ pour centrer.', test:()=> checkColor('Vive le football',false) && hasAlign('Vive le football','center'), targets:['#textColorButton','#btnAlignCenter'] },
      { num:8, txt:'Mettre « presque tous les pays du monde » en <i>italique</i>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('presque tous les pays',['I','EM']), targets:['#btnItalic'] },
    ],
    model:`<p style="text-align:center"><b>Le football</b></p><p>Le football est <span style="background-color:yellow">le sport le plus populaire du monde</span>.</p><p>Il se joue à <i>onze contre onze</i> avec un ballon rond.</p><p>Un match dure <u>quatre-vingt-dix minutes</u>.</p><p>Les règles de base :</p><ol><li>Onze joueurs par équipe</li><li>Un seul ballon</li><li>Un arbitre sur le terrain</li></ol><p>Ce sport se pratique dans <i>presque tous les pays du monde</i>.</p><p style="text-align:center"><span style="color:red">Vive le football !</span></p>`
  },
  {
    name:'La sortie au zoo',
    text:`La sortie au zoo

Vendredi prochain, notre classe visitera le zoo de la ville.

Nous verrons des lions, des girafes et des singes.

N'oubliez pas votre pique-nique et votre casquette !

Les animaux à observer :
Les lions
Les girafes
Les singes
Les perroquets

Le trajet en car durera environ trente minutes depuis l'école.

Rendez-vous à 8 heures devant l'école.`,
    consignes:[
      { num:1, txt:'Mettre le titre <b>en gras</b>', hint:H.select+'cliquez sur <b>G</b> (groupe Police).', test:fmtTest('sortie au zoo',['B','STRONG']), targets:['#btnBold'] },
      { num:2, txt:'<b>Centrer</b> le titre', hint:'Cliquez dans la ligne du titre puis sur ≡ (groupe Paragraphe).', test:alignTest('sortie au zoo','center'), targets:['#btnAlignCenter'] },
      { num:3, txt:'Mettre le titre en <span style="color:red"><b>rouge</b></span>', hint:H.select+'ouvrez la palette « A » du groupe Police et choisissez le rouge.', test:colorTest('sortie au zoo',false), targets:['#textColorButton'] },
      { num:4, txt:'Mettre <i>« des lions, des girafes et des singes »</i> en <b>italique</b>', hint:H.select+'cliquez sur <i>I</i>.', test:fmtTest('des lions',['I','EM']), targets:['#btnItalic'] },
      { num:5, txt:'<u>Souligner</u> « pique-nique et votre casquette »', hint:H.select+'cliquez sur <u>S</u>.', test:fmtTest('pique-nique',['U']), targets:['#btnUnderline'] },
      { num:6, txt:'Transformer les 4 animaux en <b>liste à puces</b>', hint:'Sélectionnez les 4 lignes puis cliquez sur •≡.', test:listAfterTextTest('Les animaux à observer','ul',4), targets:['#btnBulletList'] },
      { num:7, txt:'<b>Surligner</b> « Rendez-vous à 8 heures »', hint:H.select+'utilisez le surligneur (bouton « ab » avec la barre jaune).', test:highlightTest('Rendez-vous'), targets:['#highlightColorButton'] },
      { num:8, txt:'Mettre « environ trente minutes » en <span style="color:#4472c4"><b>bleu</b></span>', hint:H.select+'couleur → bleu (2e carré).', test:colorTest('environ trente minutes', false, 'blue'), targets:['#textColorButton'] },
    ],
    model:`<p style="text-align:center"><b><span style="color:red">La sortie au zoo</span></b></p><p>Vendredi prochain, notre classe visitera le zoo de la ville.</p><p>Nous verrons <i>des lions, des girafes et des singes</i>.</p><p>N'oubliez pas votre <u>pique-nique et votre casquette</u> !</p><p>Les animaux à observer :</p><ul><li>Les lions</li><li>Les girafes</li><li>Les singes</li><li>Les perroquets</li></ul><p>Le trajet en car durera <span style="color:#4472c4">environ trente minutes</span> depuis l'école.</p><p><span style="background-color:yellow">Rendez-vous à 8 heures</span> devant l'école.</p>`
  }
];
