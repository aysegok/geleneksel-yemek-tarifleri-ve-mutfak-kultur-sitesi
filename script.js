const $=id=>document.getElementById(id);
const tarifler=[
{ad:'Mercimek çorbası',yore:'Anadolu geneli',malz:'1 su bardağı kırmızı mercimek\n1 soğan\n1 havuç\n2 yemek kaşığı tereyağı\n6 su bardağı su\nTuz',yap:'Soğanı yağda kavurun. Havuç, yıkanmış mercimek ve suyu ekleyin. Yumuşayana kadar 25–30 dakika pişirip blenderdan geçirin.'},
{ad:'İçli köfte',yore:'Güneydoğu Anadolu',malz:'2 su bardağı ince bulgur\n1 su bardağı irmik\n300 g kıyma\n2 soğan\nCeviz, pul biber, tuz',yap:'Kıyma ve soğanı kavurup cevizle soğutun. Bulgur ve irmiği sıcak suyla ıslatıp yoğurun. Köfteleri oyup doldurun; haşlayın veya kızartın.'},
{ad:'Sütlaç',yore:'Osmanlı mutfağı',malz:'1 litre süt\n1 çay bardağı pirinç\n1 su bardağı şeker\n2 yemek kaşığı nişasta',yap:'Pirinci az suda haşlayın, sütü ekleyin. Şekeri ve sütle açılmış nişastayı katıp koyulaşana kadar karıştırın.'}
];
let ekler=[];
try{const k=JSON.parse(localStorage.getItem('tarifler'));if(Array.isArray(k))ekler=k}catch(e){}
function el(t,m){const e=document.createElement(t);e.textContent=m;return e}
function ciz(){
$('liste').textContent='';
[...tarifler,...ekler].forEach(t=>{
const d=document.createElement('details'),u=document.createElement('ul');
t.malz.split('\n').filter(Boolean).forEach(m=>u.append(el('li',m)));
d.append(el('summary',t.ad+(t.yore?' ('+t.yore+')':'')),u,el('p',t.yap));
$('liste').append(d)})}
const birimler={'Su bardağı':200,'Çay bardağı':100,'Yemek kaşığı':15,'Tatlı kaşığı':10,'Çay kaşığı':5};
const yogunluk={'Su':1,'Süt':1.03,'Un':.55,'Toz şeker':.85,'Pirinç':.85,'Bulgur':.85,'Sıvı yağ':.9};
for(const b in birimler)$('birim').add(new Option(b));
for(const m in yogunluk)$('malzeme').add(new Option(m));
function hesap(){
const ml=Math.max(0,+$('miktar').value||0)*birimler[$('birim').value];
$('sonuc').textContent=Math.round(ml)+' ml, yaklaşık '+Math.round(ml*yogunluk[$('malzeme').value])+' g'}
['miktar','birim','malzeme'].forEach(i=>$(i).addEventListener('input',hesap));
function tablo(id,satirlar){satirlar.forEach((s,i)=>{const r=$(id).insertRow();s.forEach(h=>r.append(el(i?'td':'th',h)))})}
tablo('olcuTablo',[['Ölçü','Mililitre','Un (g)','Toz şeker (g)'],...Object.entries(birimler).map(([b,v])=>[b,v,Math.round(v*.55),Math.round(v*.85)])]);
tablo('sure',[['Yemek','Yöntem','Süre','Isı'],['Kuru fasulye (ıslatılmış)','Tencere','60–90 dk','Kısık'],['Nohut (ıslatılmış)','Düdüklü','30–40 dk','Kısık'],['Pirinç pilavı','Tencere','15–20 dk','Kısık'],['Bulgur pilavı','Tencere','15–20 dk','Kısık'],['Dana haşlama','Tencere','2–3 saat','Kısık'],['Bütün tavuk (1,5 kg)','Fırın','70–90 dk','190 °C'],['Su böreği','Fırın','40–50 dk','180 °C'],['Sütlaç üstü','Fırın','15–20 dk','220 °C']]);
$('form').addEventListener('submit',e=>{
e.preventDefault();
const t=Object.fromEntries(new FormData(e.target));
if(!t.ad.trim()||!t.malz.trim()||!t.yap.trim()){$('durum').textContent='Ad, malzemeler ve yapılış alanlarını doldurun.';return}
ekler.push(t);ciz();e.target.reset();
try{localStorage.setItem('tarifler',JSON.stringify(ekler));$('durum').textContent='Tarif eklendi. Tarifler listesinde görebilirsiniz.'}
catch(x){$('durum').textContent='Tarif eklendi ama kaydedilemedi; sayfa kapanınca silinir.'}});
ciz();hesap();
