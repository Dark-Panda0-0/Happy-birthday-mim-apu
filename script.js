
/* Page flips */
function flipToPage2(){ document.querySelector('.card').classList.add('flipped'); }
function flipToPage3(){ document.querySelector('.card').classList.add('flipped-2'); }
function flipToPage1(){
    document.querySelector('.card').classList.remove('flipped');
    document.querySelector('.card').classList.remove('flipped-2');
}

/* Gift open */
document.getElementById("gift-box").onclick = () => {
    document.getElementById("gift-box").style.display = "none";
    document.getElementById("main-content").classList.remove("hidden");
};

/* Background music unlock */
document.body.addEventListener("click", () => {
    const audio = document.getElementById("bg-music");
    audio.play().catch(()=>{});
}, { once:true });

/* Falling hearts */
function createHeart(){
    const heart=document.createElement("div");
    heart.className="heart";
    heart.innerHTML="❤️";
    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(Math.random()*3+3)+"s";
    document.getElementById("hearts-container").appendChild(heart);
    setTimeout(()=>heart.remove(),5000);
}
setInterval(createHeart,300);

/* Sparkles */
function createSparkle(){
    const s=document.createElement("div");
    s.className="sparkle";
    s.style.left=Math.random()*100+"vw";
    s.style.top=Math.random()*100+"vh";
    document.getElementById("sparkle-container").appendChild(s);
    setTimeout(()=>s.remove(),2000);
}
setInterval(createSparkle,150);
