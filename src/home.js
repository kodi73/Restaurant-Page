function loadHome() {
    const content = document.querySelector("#content");
    
    const header = content.querySelector("header");
    content.innerHTML = "";
    if (header) content.appendChild(header);

    const heading = document.createElement("h1");
    heading.textContent = "Gravy-Yard";

    const description = document.createElement("p");
    description.textContent = "The most authentic gravy recipes across India.";

    content.appendChild(heading);
    content.appendChild(description);
};

export default loadHome;