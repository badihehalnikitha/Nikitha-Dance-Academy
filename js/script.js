
const menuBtn=document.getElementById("menuBtn");
const nav=document.getElementById("navbar");
if(menuBtn&&nav){
  menuBtn.addEventListener("click",()=>{
    nav.classList.toggle("open");
    const icon=menuBtn.querySelector("i");
    if(icon){icon.classList.toggle("fa-bars");icon.classList.toggle("fa-xmark");}
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("open");
    const icon=menuBtn.querySelector("i");
    if(icon){icon.classList.add("fa-bars");icon.classList.remove("fa-xmark");}
  }));
}
const reveals=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");observer.unobserve(e.target);}});
  },{threshold:.12});
  reveals.forEach(el=>observer.observe(el));
}else reveals.forEach(el=>el.classList.add("show"));

const form=document.getElementById("contactForm");
if(form){
  form.addEventListener("submit",e=>{
    e.preventDefault();
    alert("Thank you for your enquiry! We will contact you soon.");
    form.reset();
  });
}
const video=document.querySelector(".video-wrap video");
if(video) video.play().catch(()=>{});
