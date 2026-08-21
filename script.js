//Active Navbar
const navLinks = document.querySelectorAll("nav a");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle?.addEventListener("click", () => {
siteNav.classList.toggle("is-open");
const isOpen = siteNav.classList.contains("is-open");
menuToggle.setAttribute("aria-expanded", isOpen);
menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.forEach(link=>{
link.addEventListener("click",function(){
navLinks.forEach(item=>item.classList.remove("active"));
this.classList.add("active");
siteNav.classList.remove("is-open");
menuToggle?.setAttribute("aria-expanded", "false");
if(menuToggle) menuToggle.textContent = "☰";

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

// Certificate preview modal / open in new tab
(function(){
	const modal = document.getElementById('cert-modal');
	const modalImg = document.getElementById('modal-img');
	const modalOpenNew = document.getElementById('modal-opennew');
	if(!modal) return;

	function openModal(src){
		modalImg.src = src;
		modalOpenNew.href = src;
		modal.classList.add('open');
		modal.setAttribute('aria-hidden','false');
	}

	function closeModal(){
		modal.classList.remove('open');
		modal.setAttribute('aria-hidden','true');
		modalImg.src = '';
	}

	document.querySelectorAll('.view-btn, .certificate-img').forEach(el=>{
		el.addEventListener('click', function(e){
			const src = this.dataset.full || this.getAttribute('data-full') || this.src;
			if(!src) return;
			openModal(src);
		});
	});

	// close on overlay or close button
	modal.querySelectorAll('.modal-overlay, .modal-close').forEach(btn=>{
		btn.addEventListener('click', closeModal);
	});

	// close on escape
	window.addEventListener('keydown', (e)=>{
		if(e.key === 'Escape' && modal.classList.contains('open')) closeModal();
	});
})();