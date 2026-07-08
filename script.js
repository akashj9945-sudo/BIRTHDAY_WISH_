const pages=[...document.querySelectorAll('.page')];let i=0;
function show(){pages.forEach((p,n)=>p.classList.toggle('active',n===i));progress.textContent=`${i+1}/10`;
pages[i].querySelector('.next')?.addEventListener('click',()=>{i++;show()},{once:true});}
show();
const reasons=['😊 Your smile brightens everyone\'s day.','💖 You care for our family.','🌸 You are kind.','🎉 You spread happiness.','🌟 You inspire us.','🤗 You support everyone.','💕 Your heart is full of love.','🌈 You stay positive.','🎂 You deserve every happiness.','❤️ You are the best sister.'];
let r=0,b=document.getElementById('reasons'),btn=document.getElementById('reasonBtn');
if(btn){btn.onclick=()=>{if(r<reasons.length)b.innerHTML+=`<p>${reasons[r++]}</p>`;else{b.innerHTML+='<h3>And that\'s why today is all about celebrating YOU! 🎉</h3>';btn.disabled=true;}}}
for(let x=0;x<18;x++){let h=document.createElement('div');h.className='heart';h.style.left=Math.random()*100+'vw';h.style.animationDuration=(5+Math.random()*4)+'s';document.body.appendChild(h);
let bal=document.createElement('div');bal.className='balloon';bal.style.left=Math.random()*100+'vw';bal.style.animationDuration=(6+Math.random()*4)+'s';document.body.appendChild(bal);}