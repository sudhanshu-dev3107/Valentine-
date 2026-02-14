const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const popup = document.getElementById("popup");
const container = document.querySelector(".container");

openBtn.addEventListener("click", function(){

    container.style.transition = "0.5s";
    container.style.opacity = "0";
    container.style.transform = "scale(0.9)";

    setTimeout(()=>{
        container.style.display = "none";
        popup.style.display = "flex";
    },500);

});


closeBtn.addEventListener("click", function(){

    // Hide popup
    popup.style.display = "none";

    // Show container first
    container.style.display = "block";

    // Force reflow (important for animation reset)
    void container.offsetWidth;

    // Then animate back
    container.style.transition = "0.5s";
    container.style.opacity = "1";
    container.style.transform = "scale(1)";

});

function createHearts(){
    const heartsContainer = document.querySelector(".hearts");

    setInterval(()=>{
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML="❤️";
        heart.style.left=Math.random()*100+"vw";
        heart.style.animationDuration=(Math.random()*4+3)+"s";
        heart.style.fontSize=(Math.random()*20+15)+"px";
        heartsContainer.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },7000);

    },300);
}

createHearts();