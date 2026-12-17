/* Catalogue : catégories et produits (hors tissus, définis dans fabrics.js).
   kind = type de produit : il détermine la carte affichée et le message WhatsApp. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  P.data = P.data || {};

  var HANDMADE = 'Chaque broderie est faite à la main.';

  P.data.categories = [
    { id: 'hommes',  label: 'Complets hommes',  title: 'Complets hommes, broderie à la main', note: HANDMADE },
    { id: 'enfants', label: 'Complet enfant',   title: 'Complet enfant, broderie à la main',  note: HANDMADE },
    { id: 'femmes',  label: 'Robes et boubous', title: 'Robes et boubous brodés',             note: 'Tenues longues brodées de fleurs.' },
    { id: 'cheveux', label: 'Soins cheveux',    title: 'Soins cheveux PASSY',                 note: 'Crème verte onctueuse, en trois formats.' },
    { id: 'tissus',  label: 'Tissus',           title: 'Tissus au mètre',                     note: 'Vendus au mètre. Filtre par style et par couleur, puis choisis le nombre de mètres.' }
  ];

  P.data.products = [
    { id: 'complet-blanc', kind: 'garment', cat: 'hommes', name: 'Complet blanc', photo: 'broderiealamain/homme/hblanc.jpeg', price: 35000, sizes: true, handmade: true,
      desc: 'Tunique blanche à col mandarin, boutonnée sur toute la hauteur, avec un empiècement en fines lignes sur l’épaule et une poche poitrine ornée d’un petit motif brodé. Pantalon droit assorti.',
      feats: ['Ensemble 2 pièces : tunique + pantalon', 'Col mandarin, boutonnage sur toute la hauteur', 'Empiècement en fines lignes sur l’épaule', 'Poche poitrine avec motif brodé', 'Broderie faite à la main', 'Pantalon droit blanc assorti, à pli'] },
    { id: 'complet-marine', kind: 'garment', cat: 'hommes', name: 'Complet bleu marine', photo: 'broderiealamain/homme/hbfonce.jpeg', price: 35000, sizes: true, handmade: true,
      desc: 'Tunique bleu marine à col rond et petite patte de boutonnage, ornée de deux rangées de broderie en zigzag blanc sur le plastron. Pantalon droit assorti.',
      feats: ['Ensemble 2 pièces : tunique + pantalon', 'Col rond, patte de boutonnage courte', 'Broderie zigzag blanche sur le plastron', 'Broderie faite à la main', 'Manches longues', 'Pantalon droit bleu marine assorti'] },
    { id: 'complet-ciel', kind: 'garment', cat: 'hommes', name: 'Complet bleu ciel', photo: 'broderiealamain/homme/hbleu.jpg', price: 35000, sizes: true, handmade: true,
      desc: 'Tunique bleu ciel à col rond, avec un empiècement noir barré de bandes bordeaux et dorées sur l’épaule et la poitrine, une petite poche fendue passepoilée et un pli creux devant. Pantalon assorti.',
      feats: ['Ensemble 2 pièces : tunique + pantalon', 'Col rond, pli creux devant', 'Empiècement noir barré de bordeaux et d’or', 'Poche fendue passepoilée', 'Broderie faite à la main', 'Pantalon bleu ciel assorti, à pli'] },
    { id: 'complet-gris', kind: 'garment', cat: 'hommes', name: 'Complet gris-bleu', photo: 'broderiealamain/homme/hgris.jpeg', price: 35000, sizes: true, handmade: true,
      desc: 'Tunique gris ardoise à col mandarin, ornée d’une bande de losanges brodés noirs sur toute la patte, du col jusqu’en bas, avec des losanges assortis aux poignets. Pantalon droit assorti.',
      feats: ['Ensemble 2 pièces : tunique + pantalon', 'Col mandarin', 'Bande de losanges brodés sur toute la patte', 'Losanges brodés aux poignets', 'Broderie faite à la main', 'Pantalon gris assorti'] },
    { id: 'complet-beige', kind: 'garment', cat: 'hommes', name: 'Complet beige doré', photo: 'broderiealamain/homme/hmarron.jpeg', price: 35000, sizes: true, handmade: true,
      desc: 'Tunique beige doré à col rond, avec deux lignes verticales de losanges brodés (noir, blanc et marron) de part et d’autre de la patte. Pantalon droit assorti.',
      feats: ['Ensemble 2 pièces : tunique + pantalon', 'Col rond', 'Deux lignes de losanges brodés sur la poitrine', 'Broderie faite à la main', 'Manches longues', 'Pantalon droit beige assorti'] },
    { id: 'complet-sable', kind: 'garment', cat: 'hommes', name: 'Complet beige rosé', photo: 'broderiealamain/homme/hmaronclair.jpeg', price: 35000, sizes: true, handmade: true,
      desc: 'Tunique beige rosé à fines rayures ton sur ton, col rond bordé d’un liseré marron, patte centrale et poche poitrine ornées de petits losanges brodés marron et bordeaux. Pantalon assorti.',
      feats: ['Ensemble 2 pièces : tunique + pantalon', 'Fines rayures ton sur ton', 'Col rond avec liseré marron', 'Patte et poche poitrine brodées de losanges', 'Broderie faite à la main', 'Pantalon droit assorti'] },
    { id: 'enfant-beige', kind: 'garment', cat: 'enfants', name: 'Complet enfant beige', photo: 'broderiealamain/homme/henfantmaron.jpeg', price: 25000, sizes: true, sizeLabel: 'Âge ou taille de l’enfant', handmade: true,
      desc: 'Ensemble enfant : tunique beige rosé à fines rayures et col mandarin, patte à boutons, petits losanges marron brodés en diagonale de l’épaule au plastron, poche poitrine brodée. Pantalon assorti.',
      feats: ['Ensemble 2 pièces : tunique + pantalon', 'Col mandarin, patte à boutons', 'Losanges marron brodés en diagonale', 'Poche poitrine brodée', 'Broderie faite à la main', 'Pantalon droit assorti'] },
    { id: 'boubou-ciel', kind: 'garment', cat: 'femmes', name: 'Boubou bleu ciel brodé', photo: 'broderiealamain/femme/fbleu.jpg', price: 22000, sizes: true,
      desc: 'Boubou en tissu damassé satiné bleu ciel, fleurs roses brodées sur le devant, l’encolure, les manches et le bas.',
      feats: ['Tissu damassé satiné bleu ciel', 'Fleurs roses brodées : devant, encolure, manches et bas', 'Coupe longue et droite', 'Manches longues'] },
    { id: 'robe-rose', kind: 'garment', cat: 'femmes', name: 'Robe rose brodée', photo: 'broderiealamain/femme/frose.jpg', price: 20000, sizes: true,
      desc: 'Robe longue évasée en satin jacquard rose, manches 3/4, taille froncée, fleurs bleues et roses brodées sur le buste, les manches et le bas de la jupe.',
      feats: ['Satin jacquard rose', 'Manches 3/4', 'Taille froncée, coupe évasée', 'Fleurs bleues et roses brodées : buste, manches et bas de jupe'] },
    { id: 'creme-moyen', kind: 'care', cat: 'cheveux', name: 'Crème cheveux PASSY, pot moyen', photo: 'produits/crchevmoy.jpg', price: 4500,
      desc: 'Crème verte onctueuse pour les cheveux, en pot moyen transparent.',
      feats: ['Crème verte onctueuse', 'Pour les cheveux', 'Pot moyen transparent'] },
    { id: 'creme-blanc', kind: 'care', cat: 'cheveux', name: 'Crème cheveux PASSY, pot blanc', photo: 'produits/crchevmoy2.jpg', price: 4500,
      desc: 'Crème verte pour les cheveux, en pot moyen blanc avec couvercle à vis.',
      feats: ['Crème verte onctueuse', 'Pour les cheveux', 'Pot moyen blanc à couvercle à vis'] },
    { id: 'creme-petit', kind: 'care', cat: 'cheveux', name: 'Crème cheveux PASSY, petit pot', photo: 'produits/crchevpetit.jpg', price: 2500,
      desc: 'Crème verte pour les cheveux, en petit pot : pratique à tester ou à emporter.',
      feats: ['Crème verte onctueuse', 'Pour les cheveux', 'Petit pot, format pratique'] }
  ];
})(window);
