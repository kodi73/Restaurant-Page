import loadHome from "./home";
import loadContact from "./contact";
import loadMenu from "./menu";

function loadNavBar() {
    const content = document.querySelector("#content");

    const header = document.createElement("header");

    const nav = document.createElement("nav");

    const homeBtn = document.createElement("button");
    homeBtn.textContent = "Home";
    homeBtn.addEventListener("click", loadHome);

    const menuBtn = document.createElement("button");
    menuBtn.textContent = "Menu";
    menuBtn.addEventListener("click", loadMenu);

    const contactBtn = document.createElement("button");
    contactBtn.textContent = "Contact";
    contactBtn.addEventListener("click", loadContact);

    nav.appendChild(homeBtn);
    nav.appendChild(menuBtn);
    nav.appendChild(contactBtn);

    header.appendChild(nav);

    content.appendChild(header);
}

export default loadNavBar;