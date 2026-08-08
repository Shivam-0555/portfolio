//Active Navbar
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link=>{
link.addEventListener("click",function(){
navLinks.forEach(item=>item.classList.remove("active"));
this.classList.add("active");

});

});
// Scroll Animation
const observer = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
},{
threshold:0.2
});
document.querySelectorAll(".card,.project").forEach(el=>{
observer.observe(el);
});
// Header Shadow
window.addEventListener("scroll",()=>{
const header=document.querySelector("header");
header.style.boxShadow=window.scrollY>50
?"0 10px 25px rgba(0,0,0,.5)"
:"none";
});
// Typing Effect
const roles=[
"Full Stack Developer",
"Java Developer",
"Frontend Developer",
"Problem Solver"
];
let roleIndex=0;
let charIndex=0;
const roleText=document.querySelector(".role");
function type(){
if(!roleText) return;
if(charIndex<roles[roleIndex].length){
roleText.textContent+=roles[roleIndex].charAt(charIndex);
charIndex++;
setTimeout(type,100);
}
else{
setTimeout(erase,1500);
}
}
function erase(){
if(charIndex>0){
roleText.textContent=roles[roleIndex].substring(0,charIndex-1);
charIndex--;
setTimeout(erase,50);
}
else{
roleIndex=(roleIndex+1)%roles.length;
setTimeout(type,300);
}
}
type();