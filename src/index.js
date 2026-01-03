import loadHome from "./home";
import loadNavBar from "./navbar";
import "./styles.css";

function initialiseWebsite() {
    loadNavBar();
    loadHome();
}

initialiseWebsite();