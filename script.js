let button = document.querySelector("#callNavBar");
let nav = document.querySelector("#navBar");
let searchBar = document.querySelector("#search");
let sBtn = document.querySelector("#searchBtn");
let form = document.querySelector("#form");

let isNavOn = false;
let isSerOn = false;

button.addEventListener("click", () => {
    if (isNavOn === false) {
        nav.style.display = "inline";
        isNavOn = true;
    } else {
        nav.style.display = "none";
        isNavOn = false;
    }
});

sBtn.addEventListener("click", () => {
    if (isSerOn === false) {
        searchBar.style.display = "inline-block";
        form.style.display = "rounded-xl";
        isSerOn = true;
    } else {
        searchBar.style.display = "none";
        form.style.display = "rounded-full";
        isSerOn = false;
    }
});
