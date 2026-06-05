let tl = gsap.timeline();
let button = document.querySelector("nav button");
let menuOpen = false;

function init () {
    tl.from(".title-container .title-top", {x:500, opacity:0, duration:1})
    .from(".title-container .title-center-1", {opacity:0, duration:1, scale:0})
    .from(".title-container .title-center-2", {opacity:0, duration:1, scale:0})
    .from(".title-container .title-bottom", {x:-500,opacity:0, duration:1})
} 

button.addEventListener("click", ()=>{
    console.log("button clikced");
    if(!menuOpen){
        menuOpen = true;
        tl.to(".navigation-container", {opacity:1})
            .to(".fade-background", {opacity:1}, "<")
            .to(".module-bottom", {x:-15}, "<")
            .from(".inner-nav-container-1 p",{y:20, opacity:0, duration:1.3})
            .from(".inner-nav-container-2 p",{y:20, opacity:0, duration:1.3},"<")
            .from(".inner-nav-container-3 p",{y:20, opacity:0, duration:1.3}, "<")
            .from(".inner-nav-container-1 ul li",{y:20, opacity:0, stagger:0.1})
            .from(".inner-nav-container-2 a",{y:20, opacity:0},"<")
            .from(".inner-nav-container-3 ul li",{y:20, opacity:0, stagger:0.15}, "<")

    } else {
        menuOpen = false;
        tl.to(".navigation-container", {opacity:0})
            .to(".fade-background", {opacity:0}, "<")
            .to(".module-bottom", {x:0}, "<")
    }
})
 
window.addEventListener("load", function(event){
    init();
});

//GSDevTools.create();