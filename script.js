let button = document.querySelector("#callNavBar");
let nav = document.querySelector("#navBar");

let isNavOn = false;

button.addEventListener("click", () => {
    if (isNavOn === false) {
        nav.style.display = "inline";
        isNavOn = true;
    } else {
        nav.style.display = "none";
        isNavOn = false;
    }
});