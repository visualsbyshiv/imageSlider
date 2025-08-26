let index=0;
let slides=document.getElementById('slides');
let totale=slides.children.length;

function showSlides(){
    slides.style.transform=`translateX(${-index*600}px)`;
}
function nextSlide(){
    index=(index + 1)%totale;
    showSlides();
}
function prevSlide(){
    index=(index - 1 +totale)%totale;
    showSlides();
}
setInterval(nextSlide,5000);
