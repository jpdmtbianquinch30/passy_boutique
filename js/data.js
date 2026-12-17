/* PASSY : données de la boutique (numéro WhatsApp, prix, produits, tissus) */
/* Numéro WhatsApp de la boutique : chiffres seulement, avec l’indicatif (ex. 221770000000) */
var WHATSAPP='221707672792',PHONE_TXT='+221 70 767 27 92',EMAIL='passybeauty73@gmail.com';
var PRIX_METRE=1500;
var CATS=[
  {id:'hommes',label:'Complets hommes',title:'Complets hommes, broderie à la main',note:'Chaque broderie est faite à la main.'},
  {id:'enfants',label:'Complet enfant',title:'Complet enfant, broderie à la main',note:'Chaque broderie est faite à la main.'},
  {id:'femmes',label:'Robes et boubous'},
  {id:'cheveux',label:'Soins cheveux'},
  {id:'tissus',label:'Tissus',title:'Tissus au mètre',note:'Vendus au mètre. Filtre par style et par couleur, puis choisis le nombre de mètres.'}
];

/* ---------- tissus : styles et couleurs des filtres ---------- */
var STYLES=[
  {id:'uni',label:'Uni'},
  {id:'lin',label:'Aspect lin'},
  {id:'satin',label:'Satiné'},
  {id:'raye',label:'Rayé'},
  {id:'carreaux',label:'Carreaux'},
  {id:'pois',label:'Pois'},
  {id:'fleuri',label:'Fleuri'},
  {id:'imprime',label:'Imprimé'},
  {id:'dentelle',label:'Dentelle'},
  {id:'texture',label:'Texturé, jacquard'}
];
var COULEURS=[
  {id:'blanc',label:'Blanc, crème',hex:'#F4EFE3'},
  {id:'beige',label:'Beige, sable',hex:'#D6BF98'},
  {id:'marron',label:'Marron, taupe',hex:'#8C6E58'},
  {id:'gris',label:'Gris',hex:'#9EA3A6'},
  {id:'noir',label:'Noir',hex:'#1B1B1B'},
  {id:'bleu',label:'Bleu',hex:'#5C84C4'},
  {id:'vert',label:'Vert',hex:'#66814F'},
  {id:'rose',label:'Rose',hex:'#E48BA8'},
  {id:'rouge',label:'Rouge, bordeaux',hex:'#BE3B35'},
  {id:'orange',label:'Orange',hex:'#D9804A'},
  {id:'jaune',label:'Jaune, ocre',hex:'#D2A02C'},
  {id:'multi',label:'Multicolore',hex:''}
];
function styleLabel(id){var s=STYLES.filter(function(x){return x.id===id})[0];return s?s.label:''}
function colorLabel(id){var s=COULEURS.filter(function(x){return x.id===id})[0];return s?s.label:''}
function colorsTxt(a){return a.map(colorLabel).join(', ')}

/* Tissus : [réf, rayon, fichier, nom, style, couleurs (la 1re est la dominante), description] */
var TISSUS=[
 ['H01','hommes','IMG_20261216_160810.jpg','Beige crème uni','uni',['beige'],'Tissu uni beige crème, surface lisse et régulière.'],
 ['H02','hommes','IMG_20261216_160836.jpg','Ivoire uni','uni',['blanc'],'Tissu uni ivoire clair, aspect lisse et fin.'],
 ['H03','hommes','IMG_20261216_160905.jpg','Beige rosé uni','uni',['beige'],'Tissu uni beige rosé au fini doux, légèrement lustré.'],
 ['H04','hommes','IMG_20261216_160942.jpg','Gris clair aspect lin','lin',['gris'],'Tissu gris clair au tissage apparent, aspect lin.'],
 ['H05','hommes','IMG_20261216_160956.jpg','Rayé noir sur fond crème','raye',['blanc','noir'],'Fines rayures noires régulières sur fond blanc cassé.'],
 ['H06','hommes','IMG_20261216_161029.jpg','Gris taupe aspect lin','lin',['gris','beige'],'Tissu gris taupe clair, tissage apparent façon lin.'],
 ['H07','hommes','IMG_20261216_161053.jpg','Crème uni','uni',['blanc'],'Tissu uni crème, surface lisse.'],
 ['H08','hommes','IMG_20261216_161130.jpg','Bleu lavande uni','uni',['bleu'],'Tissu uni bleu lavande, teinte douce et lumineuse.'],
 ['H09','hommes','IMG_20261216_161203.jpg','Beige sable uni','uni',['beige'],'Tissu uni beige sable, surface lisse.'],
 ['H10','hommes','IMG_20261216_161244.jpg','Vert d’eau uni','uni',['vert','gris'],'Tissu uni vert d’eau très pâle, léger reflet satiné.'],
 ['H11','hommes','IMG_20261216_161307.jpg','Taupe uni','uni',['marron'],'Tissu uni taupe, tissage serré et teinte chaude.'],
 ['H12','hommes','IMG_20261216_161324.jpg','Petits carreaux noir et blanc','carreaux',['noir','blanc','gris'],'Fins carreaux noirs, gris et blancs.'],
 ['H13','hommes','IMG_20261216_161343.jpg','Bleu ciel pâle uni','uni',['bleu'],'Tissu uni bleu ciel pâle, surface lisse.'],
 ['H14','hommes','IMG_20261216_161402.jpg','Bleu glacier uni','uni',['bleu','gris'],'Tissu uni bleu clair grisé, aspect mat et doux.'],
 ['H15','hommes','IMG_20261216_161422.jpg','Gris grège uni','uni',['gris','beige'],'Tissu uni gris beige (grège), surface lisse.'],
 ['H16','hommes','IMG_20261216_161446.jpg','Gris bleuté uni','uni',['gris','bleu'],'Tissu uni gris bleuté clair, surface lisse.'],
 ['H17','hommes','IMG_20261216_161506.jpg','Beige doré uni','uni',['beige'],'Tissu uni beige doré au tombé souple.'],
 ['H18','hommes','IMG_20261216_161526.jpg','Bleu jean uni','uni',['bleu'],'Tissu bleu jean clair, aspect chambray finement chiné.'],
 ['H19','hommes','IMG_20261216_161555.jpg','Bleu denim uni','uni',['bleu'],'Tissu uni bleu denim, teinte soutenue.'],
 ['H20','hommes','IMG_20261216_161614.jpg','Taupe foncé uni','uni',['marron','gris'],'Tissu uni taupe foncé tirant sur le gris.'],
 ['H21','hommes','IMG_20261216_161631.jpg','Bleu ciel uni','uni',['bleu'],'Tissu uni bleu ciel lumineux.'],
 ['H22','hommes','IMG_20261216_161656.jpg','Lin flammé taupe','lin',['beige','marron'],'Tissu taupe beige au tissage flammé, aspect lin.'],
 ['H23','hommes','IMG_20261216_161707.jpg','Gris perle uni','uni',['gris'],'Tissu uni gris perle, surface lisse.'],

 ['F01','femmes','IMG_20261216_161809.jpg','Imprimé oriental fuchsia','imprime',['rose','multi'],'Imprimé oriental sur fond fuchsia : dragons, médaillons et pivoines turquoise et dorées.'],
 ['F02','femmes','IMG_20261216_161831.jpg','Satin noir reflets argentés','satin',['noir','gris'],'Tissu satiné noir aux reflets brillants gris argenté.'],
 ['F03','femmes','IMG_20261216_161855.jpg','Lin moutarde','lin',['jaune'],'Tissu moutarde au tissage flammé, aspect lin.'],
 ['F04','femmes','IMG_20261216_161953.jpg','Noir gaufré','texture',['noir'],'Tissu noir gaufré, surface froissée en relief.'],
 ['F05','femmes','IMG_20261216_162030.jpg','Noir à petits motifs','texture',['noir'],'Tissu noir orné de petits motifs tissés discrets.'],
 ['F06','femmes','IMG_20261216_162043.jpg','Imprimé aquarelle vert anis','imprime',['multi','blanc','vert'],'Imprimé aquarelle sur fond blanc : touches vert anis, bleu et bordeaux.'],
 ['F07','femmes','IMG_20261216_162108.jpg','Crème uni','uni',['beige','blanc'],'Tissu uni crème, surface lisse.'],
 ['F08','femmes','IMG_20261216_162130.jpg','Rose poudré rayé tissé','texture',['rose'],'Tissu rose poudré à rayures tissées ton sur ton.'],
 ['F09','femmes','IMG_20261216_162140.jpg','Dentelle rose sur noir','dentelle',['rose','noir'],'Dentelle aux motifs rose poudré sur fond noir.'],
 ['F10','femmes','IMG_20261216_162207.jpg','Anneaux bleu clair sur noir','imprime',['noir','bleu'],'Grands anneaux bleu clair sur fond noir.'],
 ['F11','femmes','IMG_20261216_162237.jpg','Rose saumon uni','uni',['rose'],'Tissu uni rose saumon, léger tissage apparent.'],
 ['F12','femmes','IMG_20261216_162257.jpg','Fleuri noir, fleurs bleues et blanches','fleuri',['noir','bleu','blanc'],'Petites fleurs blanches et bleues sur fond noir.'],
 ['F13','femmes','IMG_20261216_162315.jpg','Gris perle uni','uni',['gris'],'Tissu uni gris perle, surface lisse.'],
 ['F14','femmes','IMG_20261216_162341.jpg','Bleu acier uni','uni',['bleu','gris'],'Tissu uni bleu acier, léger reflet satiné.'],
 ['F15','femmes','IMG_20261216_162358.jpg','Gris clair aspect lin','lin',['gris'],'Tissu gris clair au tissage apparent, aspect lin.'],
 ['F16','femmes','IMG_20261216_162505.jpg','Gris clair uni','uni',['gris','blanc'],'Tissu uni gris très clair, surface lisse.'],
 ['F17','femmes','IMG_20261216_162523.jpg','Rose bonbon uni','uni',['rose'],'Tissu uni rose vif au tissage fin.'],
 ['F18','femmes','IMG_20261216_162620.jpg','Baroque vert olive, fil doré','imprime',['vert','jaune'],'Motifs baroques sur fond vert olive, rehaussés de fils dorés.'],
 ['F19','femmes','IMG_20261216_162635.jpg','Pois blancs sur vert olive','pois',['vert','blanc'],'Petits pois blancs réguliers sur fond vert olive.'],
 ['F20','femmes','IMG_20261216_162652.jpg','Tartan noir, gris et blanc','carreaux',['noir','gris','blanc'],'Grands carreaux écossais noirs, gris et blancs.'],
 ['F21','femmes','IMG_20261216_162716.jpg','Vieux rose froissé','uni',['rose'],'Tissu uni vieux rose, aspect froissé et léger.'],
 ['F22','femmes','IMG_20261216_162735.jpg','Rayé noir et blanc cassé','raye',['noir','blanc'],'Rayures verticales noires et blanc cassé.'],
 ['F23','femmes','IMG_20261216_162756.jpg','Iris blancs sur fond noir','fleuri',['noir','blanc'],'Grandes fleurs d’iris blanches sur fond noir.'],
 ['F24','femmes','IMG_20261216_162813.jpg','Rayé bleu ciel et orange','raye',['bleu','orange'],'Rayures horizontales bleu ciel et orange terracotta.'],
 ['F25','femmes','IMG_20261216_162832.jpg','Gros pois blancs sur rose brique','pois',['rose','blanc'],'Gros pois blancs sur fond rose brique.'],
 ['F26','femmes','IMG_20261216_162950.jpg','Noir uni','uni',['noir'],'Tissu uni noir profond.'],
 ['F27','femmes','IMG_20261216_163033.jpg','Satin fuchsia','satin',['rose','rouge'],'Tissu satiné fuchsia aux reflets brillants.'],
 ['F28','femmes','IMG_20261216_163042.jpg','Baroque vert olive clair','imprime',['vert','beige'],'Motifs baroques tons rosés sur fond vert olive clair.'],
 ['F29','femmes','IMG_20261216_163055.jpg','Dentelle vert sauge','dentelle',['vert'],'Dentelle fine vert sauge aux motifs floraux.'],
 ['F30','femmes','IMG_20261216_163121.jpg','Zigzag vert olive et blanc','imprime',['vert','blanc'],'Bandes en zigzag vert olive sur fond blanc.'],
 ['F31','femmes','IMG_20261216_163134.jpg','Imprimé aquarelle vert anis','imprime',['multi','blanc','vert'],'Imprimé aquarelle sur fond blanc : touches vert anis, bleu et bordeaux.'],
 ['F32','femmes','IMG_20261216_163200.jpg','Blanc cassé uni','uni',['blanc'],'Tissu uni blanc cassé, tombé souple.'],
 ['F33','femmes','IMG_20261216_163205.jpg','Imprimé noir et blanc','imprime',['noir','blanc'],'Motif abstrait blanc sur fond noir, effet dentelle.'],
 ['F34','femmes','IMG_20261216_163215.jpg','Lin vert sauge','lin',['vert'],'Tissu vert sauge au tissage apparent, aspect lin.'],
 ['F35','femmes','IMG_20261216_163243.jpg','Rouge corail uni','uni',['rouge'],'Tissu uni rouge corail, teinte vive.'],
 ['F36','femmes','IMG_20261216_163257.jpg','Jacquard géométrique gris','texture',['gris'],'Tissu gris jacquard à motif géométrique en relief.'],
 ['F37','femmes','IMG_20261216_163311.jpg','Fleuri noir et blanc','fleuri',['noir','blanc'],'Grandes fleurs blanches sur fond noir.'],
 ['F38','femmes','IMG_20261216_163323.jpg','Micro-carreaux gris','carreaux',['gris','noir'],'Très fin quadrillage gris et noir, tissage serré.'],
 ['F39','femmes','IMG_20261216_163334.jpg','Taupe clair rayé tissé','texture',['gris','beige'],'Tissu taupe clair à rayures tissées ton sur ton.'],
 ['F40','femmes','IMG_20261216_163340.jpg','Ocre doré froissé','uni',['jaune'],'Tissu uni ocre doré à l’aspect froissé.'],
 ['F41','femmes','IMG_20261216_163357.jpg','Lin ocre doré','lin',['jaune'],'Tissu ocre doré au tissage apparent, aspect lin.'],
 ['F42','femmes','IMG_20261216_163411.jpg','Grandes fleurs blanches sur bleu marine','fleuri',['bleu','blanc','rose'],'Grandes fleurs blanches à cœur rose sur fond bleu marine.'],
 ['F43','femmes','IMG_20261216_163425.jpg','Rayé gris anthracite et blanc','raye',['gris','blanc'],'Rayures gris anthracite et blanc, régulières.']
];

/* price: null = prix sur demande. À renseigner dès que les prix sont connus. */
var PRODUCTS=[
  {id:'complet-blanc',cat:'hommes',name:'Complet blanc',photo:'broderiealamain/homme/hblanc.jpeg',price:45000,sizes:true,
   desc:'Tunique blanche à col mandarin, boutonnée sur toute la hauteur, avec un empiècement en fines lignes sur l’épaule et une poche poitrine ornée d’un petit motif brodé. Pantalon droit assorti.',
   feats:['Ensemble 2 pièces : tunique + pantalon','Col mandarin, boutonnage sur toute la hauteur','Empiècement en fines lignes sur l’épaule','Poche poitrine avec motif brodé','Broderie faite à la main','Pantalon droit blanc assorti, à pli']},
  {id:'complet-marine',cat:'hommes',name:'Complet bleu marine',photo:'broderiealamain/homme/hbfonce.jpeg',price:45000,sizes:true,
   desc:'Tunique bleu marine à col rond et petite patte de boutonnage, ornée de deux rangées de broderie en zigzag blanc sur le plastron. Pantalon droit assorti.',
   feats:['Ensemble 2 pièces : tunique + pantalon','Col rond, patte de boutonnage courte','Broderie zigzag blanche sur le plastron','Broderie faite à la main','Manches longues','Pantalon droit bleu marine assorti']},
  {id:'complet-ciel',cat:'hommes',name:'Complet bleu ciel',photo:'broderiealamain/homme/hbleu.jpg',price:45000,sizes:true,
   desc:'Tunique bleu ciel à col rond, avec un empiècement noir barré de bandes bordeaux et dorées sur l’épaule et la poitrine, une petite poche fendue passepoilée et un pli creux devant. Pantalon assorti.',
   feats:['Ensemble 2 pièces : tunique + pantalon','Col rond, pli creux devant','Empiècement noir barré de bordeaux et d’or','Poche fendue passepoilée','Broderie faite à la main','Pantalon bleu ciel assorti, à pli']},
  {id:'complet-gris',cat:'hommes',name:'Complet gris-bleu',photo:'broderiealamain/homme/hgris.jpeg',price:45000,sizes:true,
   desc:'Tunique gris ardoise à col mandarin, ornée d’une bande de losanges brodés noirs sur toute la patte, du col jusqu’en bas, avec des losanges assortis aux poignets. Pantalon droit assorti.',
   feats:['Ensemble 2 pièces : tunique + pantalon','Col mandarin','Bande de losanges brodés sur toute la patte','Losanges brodés aux poignets','Broderie faite à la main','Pantalon gris assorti']},
  {id:'complet-beige',cat:'hommes',name:'Complet beige doré',photo:'broderiealamain/homme/hmarron.jpeg',price:45000,sizes:true,
   desc:'Tunique beige doré à col rond, avec deux lignes verticales de losanges brodés (noir, blanc et marron) de part et d’autre de la patte. Pantalon droit assorti.',
   feats:['Ensemble 2 pièces : tunique + pantalon','Col rond','Deux lignes de losanges brodés sur la poitrine','Broderie faite à la main','Manches longues','Pantalon droit beige assorti']},
  {id:'complet-sable',cat:'hommes',name:'Complet beige rosé',photo:'broderiealamain/homme/hmaronclair.jpeg',price:45000,sizes:true,
   desc:'Tunique beige rosé à fines rayures ton sur ton, col rond bordé d’un liseré marron, patte centrale et poche poitrine ornées de petits losanges brodés marron et bordeaux. Pantalon assorti.',
   feats:['Ensemble 2 pièces : tunique + pantalon','Fines rayures ton sur ton','Col rond avec liseré marron','Patte et poche poitrine brodées de losanges','Broderie faite à la main','Pantalon droit assorti']},
  {id:'enfant-beige',cat:'enfants',name:'Complet enfant beige',photo:'broderiealamain/homme/henfantmaron.jpeg',price:35000,sizes:true,sizeLabel:'Âge ou taille de l’enfant',
   desc:'Ensemble enfant : tunique beige rosé à fines rayures et col mandarin, patte à boutons, petits losanges marron brodés en diagonale de l’épaule au plastron, poche poitrine brodée. Pantalon assorti.',
   feats:['Ensemble 2 pièces : tunique + pantalon','Col mandarin, patte à boutons','Losanges marron brodés en diagonale','Poche poitrine brodée','Broderie faite à la main','Pantalon droit assorti']},
  {id:'boubou-ciel',cat:'femmes',name:'Boubou bleu ciel brodé',photo:'fbleu.jpg',price:22000,sizes:true,
   desc:'Boubou en tissu damassé satiné bleu ciel, fleurs roses brodées sur le devant, l’encolure, les manches et le bas.',
   feats:['Tissu damassé satiné bleu ciel','Fleurs roses brodées : devant, encolure, manches et bas','Coupe longue et droite','Manches longues']},
  {id:'robe-rose',cat:'femmes',name:'Robe rose brodée',photo:'frose.jpg',price:20000,sizes:true,
   desc:'Robe longue évasée en satin jacquard rose, manches 3/4, taille froncée, fleurs bleues et roses brodées sur le buste, les manches et le bas de la jupe.',
   feats:['Satin jacquard rose','Manches 3/4','Taille froncée, coupe évasée','Fleurs bleues et roses brodées : buste, manches et bas de jupe']},
  {id:'creme-moyen',cat:'cheveux',name:'Crème cheveux PASSY, pot moyen',photo:'crchevmoy.jpg',price:3000,sizes:false,
   desc:'Crème verte onctueuse pour les cheveux, en pot moyen transparent.',
   feats:['Crème verte onctueuse','Pour les cheveux','Pot moyen transparent']},
  {id:'creme-blanc',cat:'cheveux',name:'Crème cheveux PASSY, pot blanc',photo:'crchevmoy2.jpg',price:5000,sizes:false,
   desc:'Crème verte pour les cheveux, en pot moyen blanc avec couvercle à vis.',
   feats:['Crème verte onctueuse','Pour les cheveux','Pot moyen blanc à couvercle à vis']},
  {id:'creme-petit',cat:'cheveux',name:'Crème cheveux PASSY, petit pot',photo:'crchevpetit.jpg',price:2000,sizes:false,
   desc:'Crème verte pour les cheveux, en petit pot : pratique à tester ou à emporter.',
   feats:['Crème verte onctueuse','Pour les cheveux','Petit pot, format pratique']}
].concat(TISSUS.map(function(t){
  return {id:'tissu-'+t[0].toLowerCase(),cat:'tissus',ref:t[0],pour:t[1],name:t[3],
    photo:'tissus/'+(t[1]==='hommes'?'homme':'femme')+'/'+t[2],
    price:PRIX_METRE,unit:'m',style:t[4],colors:t[5],sizes:false,desc:t[6],
    feats:['Vendu au mètre','Style : '+styleLabel(t[4]),'Couleur : '+colorsTxt(t[5]),'Collection '+t[1],'Réf. '+t[0]]};
}));
