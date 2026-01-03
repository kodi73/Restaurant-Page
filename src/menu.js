function loadMenu() {
    const content = document.querySelector("#content");

    const header = content.querySelector("header");
    content.innerHTML = "";
    if (header) content.appendChild(header);

    const heading = document.createElement("h1");
    heading.textContent = "Behold the truth.";

    const description = document.createElement("p");
    description.textContent = "Butter Chicken masala";

    content.appendChild(heading);
    content.appendChild(description);
}

export default loadMenu;