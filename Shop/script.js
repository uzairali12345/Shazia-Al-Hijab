
/* ===== HEADER SCROLL EFFECT ===== */
window.addEventListener("scroll", function(){
    let header = document.querySelector("header");

    if(window.scrollY > 50){
        header.classList.add("scrolled");
    }else{
        header.classList.remove("scrolled");
    }
});


/* ===== HERO AUTO SLIDER ===== */

let slides = document.querySelectorAll(".slide");
let index = 0;

function slider(){
    slides.forEach(slide => slide.classList.remove("active"));

    slides[index].classList.add("active");

    index++;

    if(index >= slides.length){
        index = 0;
    }
}

setInterval(slider, 4000);


/* ===== CATEGORY SCROLL ANIMATION ===== */

const categories = document.querySelectorAll(".category");

function categoryAnimation(){
    categories.forEach(cat=>{
        let position = cat.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){
            cat.classList.add("show");
        }
    });
}

window.addEventListener("scroll", categoryAnimation);


/* ===== SEARCH BOX BASIC FUNCTION ===== */

let searchInput = document.querySelector(".icons input");

searchInput.addEventListener("keyup", function(){
    console.log("Searching:", searchInput.value);
});


let cart = [];
let cartCount = document.getElementById("cartCount");

/* ===== ADD TO CART FUNCTION ===== */

function addToCart(name, price){

    cart.push({
        product:name,
        price:price
    });

    cartCount.innerText = cart.length;

    alert(name + " Added To Cart ✅");
}

/* ===== CATEGORY CLICK DEMO CART ===== */

document.querySelectorAll(".category").forEach(cat=>{

    cat.addEventListener("click", function(){

        let productName = this.querySelector("p").innerText;

        addToCart(productName, 0);

    });

});