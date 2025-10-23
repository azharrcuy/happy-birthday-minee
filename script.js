// 🌟 Efek bintang
const starsCanvas = document.getElementById("starsCanvas");
const ctx = starsCanvas.getContext("2d");
starsCanvas.width = innerWidth;
starsCanvas.height = innerHeight;
const stars = Array.from({length:120},()=>({
  x:Math.random()*starsCanvas.width,
  y:Math.random()*starsCanvas.height,
  r:Math.random()*1.5,
  a:Math.random(),
  d:0.005+Math.random()*0.01
}));
function drawStars(){
  ctx.clearRect(0,0,starsCanvas.width,starsCanvas.height);
  ctx.fillStyle="#fff";
  for(let s of stars){
    ctx.globalAlpha=s.a;
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
    s.a+=s.d;
    if(s.a<=0||s.a>=1)s.d=-s.d;
  }
  requestAnimationFrame(drawStars);
}
drawStars();

// 🌈 Efek teks utama
const lines=[
  'Selamat ulang tahun cintaku 💜',
  'Semoga setiap langkahmu selalu bercahaya 🌙',
  'Aku beruntung bisa mencintaimu setiap hari 💙'
];
let iLine=0,iChar=0,typed=document.getElementById('typed');
function typeLoop(){
  if(iLine>=lines.length)return;
  const line=lines[iLine];
  if(iChar<=line.length){
    typed.textContent=line.slice(0,iChar++);
    setTimeout(typeLoop,60);
  }else{
    iLine++;iChar=0;
    setTimeout(typeLoop,900);
  }
}
typeLoop();

 document.getElementById('date').textContent = '24 Oktober 2025';

const openBtn=document.getElementById('openBtn');
const modal=document.getElementById('modal');
const closeBtn=document.getElementById('closeBtn');
const audio=document.getElementById('bgAudio');
const popupText=document.getElementById('popupText');
const photoContainer=document.getElementById('photoContainer');

const msg=`Heii kamu 💕 Selamat ulang tahun yaa sayangku...
Hari ini dunia jadi lebih indah karena ada kamu yang lahir.
Semoga senyum kamu nggak pernah hilang,
dan bahagiamu selalu nyala di setiap langkahmu 💙💜
Aku cinta kamu selamanya 💞`;

const photos=[
  {src:'mine1.jpeg',text:'walau kita lagi dipisahin jarak, aku tetep ngerasa deket banget sama kamu. Aku inget semua hal kecil tentang kita — tawa kamu, obrolan malam-malam panjang, dan cara kamu ngomong "aku kangen" yang selalu bikin aku senyum sendiri. Hari ini spesial banget, karena di hari ini orang paling aku sayang lahir ke dunia 🥰'},
  {src:'mine2.jpeg',text:'Aku harap hari ini jadi hari yang penuh senyum dan kebahagiaan buat kamu. Aku tau aku sering banget bikin kamu bete, ngomongnya kadang nyakitin, atau sikapku yang nggak peka. Aku minta maaf banget ya, aku nggak pernah bermaksud bikin kamu sedih. Aku cuma... kadang gak tau cara yang bener buat ngungkapin rasa sayangku 😔'},
  {src:'mine3.jpeg',text:'Aku bersyukur banget bisa jatuh cinta sama kamu, meski kita jauh dan cuma bisa ketemu lewat layar. Kamu itu rumah buat hatiku, tempat aku ngerasa tenang, bahkan cuma lewat suara. Semoga di ulang tahunmu ini, semua doa baik nyampe ke kamu dan semoga aku juga bisa jadi bagian dari kebahagiaan kamu'},
  {src:'mine4.jpeg',text:'Aku janji, nanti bakal ada hari di mana aku bisa ngucapin ulang tahun langsung di depan kamu, sambil peluk erat dan bilang “makasih udah lahir, aku sayang kamu banget.” Tapi buat sekarang, biar kata-kata ini dulu yang jadi pelukan dari jauh. Aku cinta kamu, dan aku bakal terus nunggu hari di mana jarak ini akhirnya nggak ada lagi 💞'}
];

let hasOpened=false;
let isTyping=false;

openBtn.addEventListener('click',()=>{
  modal.classList.add('show');
  if(!isTyping){
    typePopupText();
    isTyping=true;
  }
  if(!hasOpened){
    startHearts();
    hasOpened=true;
  }
  audio.currentTime=0;
  audio.play().catch(()=>alert("Izinkan browser memutar audio ya 💜"));
});

closeBtn.addEventListener('click',()=>modal.classList.remove('show'));

function typePopupText(){
  popupText.textContent="";
  let i=0;
  function typing(){
    if(i<msg.length){
      popupText.textContent+=msg.charAt(i);
      i++;
      setTimeout(typing,40);
    }else{
      isTyping=false;
      showPhotosAnimated();
    }
  }
  typing();
}

function showPhotosAnimated(){
  photoContainer.innerHTML="";
  let index=0;
  function showNext(){
    if(index>=photos.length)return;
    const wrap=document.createElement('div');
    wrap.className='photo-wrap';
    wrap.style.display='flex';
    wrap.style.alignItems='center';
    wrap.style.justifyContent='center';
    wrap.style.gap='20px';
    wrap.style.marginTop='20px';
    wrap.style.flexDirection=index%2===0?'row':'row-reverse';

    const img=document.createElement('img');
    img.src=photos[index].src;
    img.alt='Foto Favorit';
    img.style.width='140px';
    img.style.height='140px';
    img.style.borderRadius='18px';
    img.style.objectFit='cover';
    img.style.boxShadow='0 0 20px rgba(123,110,246,0.4)';

    const txt=document.createElement('p');
    txt.className='photo-text';
    txt.textContent=photos[index].text;

    wrap.appendChild(img);
    wrap.appendChild(txt);
    photoContainer.appendChild(wrap);

    setTimeout(()=>wrap.classList.add('show'),200);
    index++;
    setTimeout(showNext,1600);
  }
  showNext();
}

function startHearts(){
  setInterval(()=>{
    const heart=document.createElement('div');
    heart.className='heart';
    heart.textContent=Math.random()>0.5?'💙':'💜';
    heart.style.left=Math.random()*100+'vw';
    heart.style.animationDuration=(5+Math.random()*4)+'s';
    heart.style.fontSize=(18+Math.random()*16)+'px';
    heart.style.transform=`rotate(${Math.random()*360}deg)`;
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),9000);
  },350);
}
