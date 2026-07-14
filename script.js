const startBtn = document.getElementById("startBtn");

const letter = document.getElementById("letter");

const gallery = document.querySelector(".gallery");

const end = document.querySelector(".end");

const hero = document.querySelector(".hero");

const hearts = document.querySelector(".hearts");

const heartBtn = document.getElementById("heartBtn");

startBtn.addEventListener("click", () => {

    hero.style.display = "none";

    letter.classList.remove("hidden");

    gallery.classList.remove("hidden");

    end.classList.remove("hidden");

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// Floating Hearts

function createHeart(){

    const heart = document.createElement("span");

    heart.innerHTML = "💖";

    heart.style.left = Math.random()*100+"vw";

    heart.style.fontSize = (18+Math.random()*25)+"px";

    heart.style.animationDuration = (5+Math.random()*5)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,500);

// Final Heart Button

heartBtn.addEventListener("click",()=>{

    heartBtn.innerHTML="🥰";

    for(let i=0;i<25;i++){

        setTimeout(createHeart,i*120);

    }

    alert("Thank you for visiting my little surprise ❤️");

});