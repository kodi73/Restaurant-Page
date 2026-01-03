function loadContact() {
    const content = document.querySelector("#content");
    
    const header = content.querySelector("header");
    content.innerHTML = "";
    if (header) content.appendChild(header);

    const heading = document.createElement("h1");
    heading.textContent = "Contact Us";

    const description = document.createElement("p");
    description.textContent = "Reach us at letsgo@gravyyard.com";

    content.appendChild(heading);
    content.appendChild(description);
}

export default loadContact;