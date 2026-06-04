
// Subscribe Button Popup 

function subscribeMsg(){
   alert("Thanks For Subscribing To TechWire!");
}

// Search Click Popup

function searchMsg(){
   let userInput = prompt("Search Here:");

   if(userInput){
      alert("You searched: " + userInput);
   }
}
// welcome popup

window.onload = function(){

alert("Welcome To TechWire Website");

}
// top btn
function goTop(){

window.scrollTo({
top:0,
behavior:"smooth"
});

}
//  Loading Screen Effect
window.addEventListener(

"load",

function(){

document.getElementById(
"loader"
).style.display = "none";

}

);
// dark mode btn
function darkMode(){

document.body.classList.toggle("dark");

}

// image slider

let heroImages = [

"images/hero section1.jpg",

"images/mac1.png",

"images/mac2.png",

];

let current = 0;

setInterval(function(){

current++;

if(current >= heroImages.length){

current = 0;

}

document.getElementById(
"heroSection"
).style.backgroundImage =
`url(${heroImages[current]})`;

},3000);
// header styling using java
window.addEventListener(

"scroll",

function(){

let header =
document.getElementById(
"header"
);

if(window.scrollY > 100){

header.style.background =
"#CDF8EB";

header.style.padding =
"10px 0";

}

else{

header.style.background =
"transparent";

header.style.padding =
"20px 0";

}

}

);

// ── MOBILE HAMBURGER MENU ──────────────────────────────────
(function () {
    function initHamburger() {
        var header = document.querySelector('.header');
        if (!header) return;

        // Create hamburger button
        var btn = document.createElement('button');
        btn.className = 'hamburger-btn';
        btn.setAttribute('aria-label', 'Toggle menu');
        btn.innerHTML = '<span></span><span></span><span></span>';

        // Create mobile nav drawer
        var drawer = document.createElement('div');
        drawer.className = 'mobile-nav-drawer';
        drawer.innerHTML =
            '<a href="/Techonology.html">TECHNOLOGY</a>' +
            '<a href="/Gadget.html">GADGET</a>' +
            '<a href="/Software.html">SOFTWARE</a>' +
            '<a href="/Apps.html">APPS</a>' +
            '<a href="/Games.html">GAMES</a>' +
            '<a href="/Podcast.html">PODCASTS</a>' +
            '<div class="drawer-actions">' +
            '  <a href="#" class="drawer-subscribe" onclick="subscribeMsg()">Subscribe</a>' +
            '  <a href="#" class="drawer-signin">Sign In</a>' +
            '</div>';

        header.appendChild(btn);
        document.body.appendChild(drawer);

        btn.addEventListener('click', function () {
            var isOpen = drawer.classList.contains('open');
            btn.classList.toggle('open', !isOpen);
            drawer.classList.toggle('open', !isOpen);
        });

        // Close drawer on link click
        drawer.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                btn.classList.remove('open');
                drawer.classList.remove('open');
            });
        });

        // Close on outside tap
        document.addEventListener('click', function (e) {
            if (!header.contains(e.target) && !drawer.contains(e.target)) {
                btn.classList.remove('open');
                drawer.classList.remove('open');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHamburger);
    } else {
        initHamburger();
    }
})();
//  top btn
const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});