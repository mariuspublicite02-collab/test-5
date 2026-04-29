/* COUNTDOWN */
const targetDate = new Date("Nov 14, 2026 16:00:00").getTime();

setInterval(() => {
const now = new Date().getTime();
const diff = targetDate - now;

const d = Math.floor(diff / (1000*60*60*24));
const h = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
const m = Math.floor((diff%(1000*60*60))/(1000*60));
const s = Math.floor((diff%(1000*60))/1000);

document.getElementById("countdown").innerHTML =
`${d} zile • ${h} ore • ${m} min • ${s} sec`;

},1000);


/* SCROLL ANIMATION */
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll(){
reveals.forEach(el=>{
const top = el.getBoundingClientRect().top;
if(top < window.innerHeight - 80){
el.classList.add('active');
}
});
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();