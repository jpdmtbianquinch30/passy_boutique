(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var fmt=function(n){return new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/[\u00a0\u202f]/g,' ')+' FCFA'};
var ICONS={
  wa:'<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  bag:'<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>'
};
function ic(n){return '<svg class="ic'+(n==='wa'?' fill':'')+'" viewBox="0 0 24 24" aria-hidden="true">'+ICONS[n]+'</svg>'}
var store={
  get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
  set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
var S={cat:'all',cart:[],detailId:null,m:{},t:{pour:'all',style:'all',color:'all'}};
var saved=store.get('passy-cart');
if(Array.isArray(saved)){S.cart=saved.filter(function(l){return l&&typeof l.id==='string'&&l.qty>0&&prod(l.id)})}

function prod(id){for(var i=0;i<PRODUCTS.length;i++){if(PRODUCTS[i].id===id)return PRODUCTS[i]}return null}
function catOf(id){return CATS.filter(function(x){return x.id===id})[0]}
function catLabel(id){var c=catOf(id);return c?(c.title||c.label):''}
function priceTxt(p){return p.price===null?'Prix sur demande':fmt(p.price)+(p.unit==='m'?' / m':'')}
function meters(id){return S.m[id]||1}
var toastT;
function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){el.classList.remove('on')},2400)}
/* ---------- messages WhatsApp ---------- */
var LINE='━━━━━━━━━━━━━━━━';
function productMsg(p){
  var u=p.unit==='m',n=u?meters(p.id):1;
  var L=['✨ *PASSY BOUTIQUE* ✨',LINE,'','Bonjour 👋',(u?'Ce tissu m’a séduit(e), je souhaite le commander :':'Cet article m’a séduit(e), je souhaite le commander :'),'','🛍️ *'+p.name+'*'+(p.ref?' (Réf. '+p.ref+')':''),'📂 '+catLabel(p.cat)];
  if(u){
    L.push('🎨 Style : '+styleLabel(p.style)+' · Couleur : '+colorsTxt(p.colors),'📏 Métrage : '+n+' m × '+fmt(p.price),'💰 *Total : '+fmt(p.price*n)+'*');
  }else{
    L.push('💰 Prix : '+(p.price===null?'à confirmer':fmt(p.price)));
    if(p.sizes)L.push('📏 '+(p.sizeLabel||'Taille souhaitée')+' : ');
    L.push('🔢 Quantité : 1');
  }
  L.push('',LINE,'Pouvez-vous me confirmer la disponibilité, le délai et la livraison ? 🙏','Merci beaucoup, belle journée 🌹');
  return L.join('\n');
}
function cartMsg(){
  var L=['✨ *PASSY BOUTIQUE* ✨',LINE,'','Bonjour 👋','Je souhaite passer commande :',''],total=0,unpriced=0;
  S.cart.forEach(function(l){
    var p=prod(l.id);if(!p)return;
    if(p.unit==='m'){
      L.push('🧵 *'+l.qty+' m × '+p.name+' (Réf. '+p.ref+')*'+(p.price!==null?' : '+fmt(p.price*l.qty):''));
      L.push('   ↳ '+styleLabel(p.style)+' · '+colorsTxt(p.colors));
    }else{
      L.push('🛍️ *'+l.qty+' × '+p.name+'*'+(p.price!==null?' : '+fmt(p.price*l.qty):''));
    }
    if(p.price===null)unpriced++;else total+=p.price*l.qty;
  });
  L.push('',LINE);
  if(total>0)L.push('💰 *Total : '+fmt(total)+'*'+(unpriced?' + '+unpriced+' article(s) au prix à confirmer':''));
  else L.push('💰 Prix : à confirmer');
  var name=$('#c-name').value.trim(),phone=$('#c-phone').value.trim(),addr=$('#c-addr').value.trim(),note=$('#c-note').value.trim();
  var pay=($('input[name="pay"]:checked')||{}).value;
  var info=[];
  if(name)info.push('👤 Nom : '+name);
  if(phone)info.push('📞 Téléphone : '+phone);
  if(addr)info.push('📍 Adresse : '+addr);
  if(pay)info.push('💳 Paiement : '+pay);
  if(note)info.push('📝 Précisions : '+note);
  if(info.length){L.push('');info.forEach(function(x){L.push(x)})}
  L.push('',LINE,'Merci de me confirmer la disponibilité et la livraison 🙏','Belle journée 🌹');
  return L.join('\n');
}
function waUrl(msg){return 'https://wa.me/'+WHATSAPP.replace(/\D/g,'')+'?text='+encodeURIComponent(msg)}
function openWA(msg){
  var a=document.createElement('a');a.href=waUrl(msg);a.target='_blank';a.rel='noopener';
  document.body.appendChild(a);a.click();a.remove();
}
function stepper(p,kind){
  var k=kind==='detail'?'data-m':'data-m';
  return '<div class="qty"><button type="button" '+k+'="dec" data-k="'+p.id+'" aria-label="Un mètre de moins">−</button>'+
    '<output data-mo="'+p.id+'" aria-live="polite">'+meters(p.id)+'</output>'+
    '<button type="button" '+k+'="inc" data-k="'+p.id+'" aria-label="Un mètre de plus">+</button></div>';
}
var TP=PRODUCTS.filter(function(p){return p.cat==='tissus'});
function tMatch(p,f){return (f.pour==='all'||p.pour===f.pour)&&(f.style==='all'||p.style===f.style)&&(f.color==='all'||p.colors.indexOf(f.color)>-1)}
function tCount(key,val){var f={pour:S.t.pour,style:S.t.style,color:S.t.color};f[key]=val;return TP.filter(function(p){return tMatch(p,f)}).length}

function stem(p){return p.photo.split('/').pop().replace(/\.\w+$/,'')}
function img(p,big){return 'img/'+(big?'l':'t')+'/'+stem(p)+'.webp'}
function mediaOf(p,big){var wh=big?'':(p.unit==='m'?' width="520" height="520"':' width="520" height="650"');return '<img class="media" src="'+img(p,big)+'" alt="'+esc(p.name)+'"'+wh+' loading="lazy" decoding="async">'}
var io=null;
function reveal(){var els=document.querySelectorAll('.rv:not(.vis)');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('vis')});return}
  io=io||new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{rootMargin:'0px 0px -5% 0px'});
  els.forEach(function(e){io.observe(e)})}
function card(p){var t=p.unit==='m';
  return '<article class="card'+(t?' tissu':'')+' rv"><div class="ph"><button type="button" class="mediabtn" data-detail="'+p.id+'" aria-label="Voir : '+esc(p.name)+'">'+mediaOf(p)+(t?'<span class="ref">'+p.ref+'</span>':'')+'</button>'+
    (t?'<button type="button" class="add" data-add="'+p.id+'" aria-label="Ajouter 1 mètre : '+esc(p.name)+'">+</button>':'')+'</div>'+
    '<div class="body"><h3>'+esc(p.name)+'</h3><p class="price">'+priceTxt(p)+'</p>'+
    (t?'':'<div class="acts"><button type="button" class="btn wa" data-order="'+p.id+'">'+ic('wa')+'Commander</button><button type="button" class="btn sq" data-detail="'+p.id+'" aria-label="Voir le détail">'+ic('eye')+'</button></div>')+'</div></article>'}
function teaser(){var th=[7,30,52,60].map(function(i){var p=TP[i];return p?'<img src="'+img(p)+'" alt="" width="120" height="120" loading="lazy">':''}).join('');
  return '<a class="teaser rv" href="#tissus"><div class="tt"><span class="eyebrow">Au mètre</span><h2>Nos tissus</h2><p>'+TP.length+' tissus à '+fmt(PRIX_METRE)+' le mètre. Choisis ta couleur, ton style, ton métrage.</p><span class="btn gold">Découvrir les tissus →</span></div><div class="stack">'+th+'</div></a>'}
function renderTissus(){
  var box=$('#tfilters');if(!box)return;var on=function(k,v){return S.t[k]===v};
  var seg=[['all','Tous'],['hommes','Hommes'],['femmes','Femmes']].map(function(o){return '<button type="button" data-tf="pour" data-v="'+o[0]+'" aria-pressed="'+on('pour',o[0])+'">'+o[1]+'</button>'}).join('');
  var cols=COULEURS.map(function(c){return '<button type="button" class="sw" data-tf="color" data-v="'+c.id+'" aria-pressed="'+on('color',c.id)+'" aria-label="'+c.label+'" title="'+c.label+'"'+(tCount('color',c.id)||on('color',c.id)?'':' disabled')+'><i class="dot'+(c.id==='multi'?' multi':'')+'"'+(c.hex?' style="background:'+c.hex+'"':'')+'></i></button>'}).join('');
  var sty=STYLES.map(function(s){return '<button type="button" class="chip sm" data-tf="style" data-v="'+s.id+'" aria-pressed="'+on('style',s.id)+'"'+(tCount('style',s.id)||on('style',s.id)?'':' disabled')+'>'+s.label+'</button>'}).join('');
  box.innerHTML='<div class="seg" role="group" aria-label="Collection">'+seg+'</div><div class="swrow" role="group" aria-label="Couleur">'+cols+'</div><div class="strow" role="group" aria-label="Style">'+sty+'</div>';
  var items=TP.filter(function(p){return tMatch(p,S.t)});var act=S.t.pour!=='all'||S.t.style!=='all'||S.t.color!=='all';
  $('#tcount').innerHTML='<span>'+items.length+' tissu'+(items.length>1?'s':'')+' · '+fmt(PRIX_METRE)+' / m</span>'+(act?'<button type="button" class="link" data-treset="1">Tout afficher</button>':'');
  $('#tgrid').innerHTML=items.length?items.map(card).join(''):'<div class="empty">Aucun tissu pour cette sélection.</div>';reveal()}
function renderShop(){
  $('#filters').innerHTML=[{id:'all',label:'Tout'}].concat(CATS).map(function(c){var on=c.id==='tissus'?S.view==='tissus':(S.view==='shop'&&S.cat===c.id);return '<button type="button" class="chip" data-cat="'+c.id+'" aria-pressed="'+on+'">'+c.label+'</button>'}).join('');
  $('#catalogue').innerHTML=CATS.filter(function(c){return c.id!=='tissus'&&(S.cat==='all'||S.cat===c.id)}).map(function(c){
    return '<section class="group"><div class="gh"><h2>'+(c.title||c.label)+'</h2>'+(c.note?'<p>'+c.note+'</p>':'')+'</div><div class="grid">'+PRODUCTS.filter(function(p){return p.cat===c.id}).map(card).join('')+'</div></section>'}).join('')+(S.cat==='all'?teaser():'');
  reveal()}
var prev=null;
function route(){var v=location.hash==='#tissus'?'tissus':'shop';if(v===prev)return;S.view=v;$('#view-shop').hidden=v!=='shop';$('#view-tissus').hidden=v!=='tissus';renderShop();if(v==='tissus')renderTissus();if(prev!==null)window.scrollTo(0,0);prev=v}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-order],[data-detail],[data-add],[data-cat],[data-q],[data-tf],[data-m],[data-treset]');if(!t)return;var d=t.dataset;
  if(d.order){orderNow(d.order)}else if(d.detail){openDetail(d.detail)}else if(d.add){addToCart(d.add)}
  else if(d.cat){if(d.cat==='tissus'){location.hash='tissus'}else{S.cat=d.cat;if(S.view==='tissus'){location.hash=''}else{renderShop()}}}
  else if(d.tf){S.t[d.tf]=(S.t[d.tf]===d.v&&d.v!=='all')?'all':d.v;renderTissus()}
  else if(d.treset){S.t={pour:'all',style:'all',color:'all'};renderTissus()}
  else if(d.m){setMeters(d.k,meters(d.k)+(d.m==='inc'?1:-1))}
  else if(d.q){var l=S.cart.find(function(x){return x.id===d.k});if(l){l.qty+=d.q==='inc'?1:-1;S.cart=S.cart.filter(function(x){return x.qty>0});saveCart();renderCart()}}
});

function renderDetail(){
  var p=prod(S.detailId);if(!p)return;
  var t=p.unit==='m';
  $('#detailBody').innerHTML=
    '<div class="d-media">'+mediaOf(p,1)+'</div>'+
    '<div class="d-info"><p class="d-cat">'+esc(catLabel(p.cat))+(t?' · '+(p.pour==='hommes'?'Hommes':'Femmes'):'')+'</p><h2 id="detailTitle">'+esc(p.name)+'</h2>'+
    '<div class="price-row"><span class="price'+(p.price===null?' none':'')+'">'+priceTxt(p)+'</span></div>'+
    '<p class="d-desc">'+esc(p.desc)+'</p>'+
    '<ul class="feats">'+p.feats.map(function(f){return '<li>'+esc(f)+'</li>'}).join('')+'</ul>'+
    (t?'<div class="d-meters"><span>Nombre de mètres</span>'+stepper(p,'detail')+'<strong id="dtotal">'+fmt(p.price*meters(p.id))+'</strong></div>':'')+
    '<p class="d-note">'+(t?'Prix au mètre. Disponibilité du métrage et livraison confirmées avec toi sur WhatsApp.':'Prix, disponibilité et délai de livraison confirmés avec toi sur WhatsApp.'+(p.sizes?' Tu précises ta taille dans le message.':''))+'</p>'+
    '<div class="d-actions">'+
      '<button type="button" class="btn wa" data-order="'+p.id+'">'+ic('wa')+'Commander sur WhatsApp</button>'+
      '<button type="button" class="btn" data-add="'+p.id+'">'+ic('bag')+'Ajouter au panier</button>'+
    '</div></div>';
}
var detailFocus=null;
function openDetail(id){S.detailId=id;detailFocus=document.activeElement;renderDetail();$('#detail').hidden=false;$('#closeDetail').focus()}
function closeDetail(){S.detailId=null;$('#detail').hidden=true;if(detailFocus&&detailFocus.focus)detailFocus.focus()}
function setMeters(id,v){
  var p=prod(id);if(!p)return;
  v=Math.max(1,Math.min(50,v));S.m[id]=v;
  Array.prototype.forEach.call(document.querySelectorAll('[data-mo="'+id+'"]'),function(o){o.textContent=v});
  var dt=$('#dtotal');if(dt&&S.detailId===id)dt.textContent=fmt(p.price*v);
}
function saveCart(){store.set('passy-cart',S.cart)}
function updateMsg(){
  var empty=!S.cart.length,a=$('#wa');
  $('#msg').value=empty?'':cartMsg();
  a.setAttribute('aria-disabled',String(empty));
  if(empty){a.removeAttribute('href')}else{a.href=waUrl($('#msg').value)}
  $('#copy').disabled=empty;
}
function renderCart(){
  var n=S.cart.length,total=0,unpriced=0;
  $('#cartCount').textContent=n;$('#cartCount').hidden=!n;
  if(!S.cart.length){
    $('#lines').innerHTML='<div class="empty">Ton panier est vide. Ajoute un article depuis sa fiche détail.</div>';
    $('#sum').innerHTML='';
  }else{
    $('#lines').innerHTML=S.cart.map(function(l){
      var p=prod(l.id),u=p.unit==='m';
      if(p.price===null)unpriced++;else total+=p.price*l.qty;
      return '<div class="line"><div><strong>'+esc(p.name)+(u?' <span class="muted">('+p.ref+')</span>':'')+'</strong><div class="sub">'+priceTxt(p)+(u?' · '+esc(colorsTxt(p.colors)):'')+'</div></div>'+
        '<div class="qty"><button type="button" data-q="dec" data-k="'+p.id+'" aria-label="'+(u?'Retirer un mètre':'Retirer un')+'">−</button><output>'+l.qty+(u?' m':'')+'</output><button type="button" data-q="inc" data-k="'+p.id+'" aria-label="'+(u?'Ajouter un mètre':'Ajouter un')+'">+</button></div></div>';
    }).join('');
    $('#sum').innerHTML='<span>Total</span><span>'+(total>0?fmt(total):'À confirmer')+(total>0&&unpriced?' + à confirmer':'')+'</span>';
  }
  updateMsg();
}
function addToCart(id){
  var p=prod(id);if(!p)return;
  var u=p.unit==='m',n=u?meters(id):1;
  var l=S.cart.find(function(x){return x.id===id});
  if(l){l.qty+=n}else{S.cart.push({id:id,qty:n})}
  saveCart();renderCart();toast(u?'Ajouté au panier · '+n+' m':'Ajouté au panier');
}
/* Commander : ouvre WhatsApp avec le message du produit choisi, prêt à envoyer. */
function orderNow(id){var p=prod(id);if(!p)return;openWA(productMsg(p));toast('Ouverture de WhatsApp…')}
var lastFocus=null;
function openCart(){lastFocus=document.activeElement;$('#scrim').hidden=false;$('#cart').hidden=false;$('#closeCart').focus()}
function closeCart(){$('#scrim').hidden=true;$('#cart').hidden=true;if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.addEventListener('input',function(e){if(e.target.closest('#cform'))updateMsg()});
$('#openCart').addEventListener('click',openCart);
$('#closeCart').addEventListener('click',closeCart);
$('#scrim').addEventListener('click',closeCart);
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  if(!$('#contact').hidden)closeContact();else if(!$('#cart').hidden)closeCart();else if(!$('#detail').hidden)closeDetail();
});
$('#closeDetail').addEventListener('click',closeDetail);
$('#detail').addEventListener('click',function(e){if(e.target.id==='detail')closeDetail()});
$('#clear').addEventListener('click',function(){S.cart=[];saveCart();renderCart()});
$('#wa').addEventListener('click',function(e){if(this.getAttribute('aria-disabled')==='true'){e.preventDefault();toast('Ajoute un article au panier')}});
$('#copy').addEventListener('click',function(){
  var txt=$('#msg').value;
  var fallback=function(){var m=$('#msg');m.select();toast('Message sélectionné, copie-le')};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast('Message copié')},fallback)}else{fallback()}
});
var contactFocus=null;
function openContact(){
  contactFocus=document.activeElement;
  $('#contactBody').innerHTML=
    '<div class="csocial">'+
      '<a class="cbtn wa" href="https://wa.me/'+WHATSAPP+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+ic('wa')+'</a>'+
      '<a class="cbtn" href="tel:+'+WHATSAPP+'" aria-label="Appeler">'+ic('phone')+'</a>'+
      '<a class="cbtn" href="mailto:'+EMAIL+'" aria-label="Envoyer un email">'+ic('mail')+'</a>'+
    '</div>'+
    '<ul class="clist"><li>'+ic('phone')+'<span>'+PHONE_TXT+'</span></li><li>'+ic('mail')+'<span>'+EMAIL+'</span></li></ul>';
  $('#contact').hidden=false;$('#closeContact').focus();
}
function closeContact(){$('#contact').hidden=true;if(contactFocus&&contactFocus.focus)contactFocus.focus()}
$('#openContact').addEventListener('click',openContact);
$('#closeContact').addEventListener('click',closeContact);
$('#contact').addEventListener('click',function(e){if(e.target.id==='contact')closeContact()});
window.addEventListener('hashchange',route);
$('#fab').href='https://wa.me/'+WHATSAPP;
route();renderCart();

})();
