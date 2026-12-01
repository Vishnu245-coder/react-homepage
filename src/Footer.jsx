import React from "react";
import ReactDOM from "react-dom/client";
import "./Footer.css";

function Footer(){
    return(
        <>
        <div className="FootObj">
            <div className="footBrand">
            <h1>Fullstack Foodie<span>Hub.</span></h1>
            <p>Brightning Happiness to you Table, one meal ata time.</p>
            </div>
            <div className="footColumn">
                <p className="footHeading">Explore</p>
                <a className="footLink" href="#">Home.</a>
                <a className="footLink" href="#">Menu.</a>
                <a className="footLink" href="#">Offers</a>
            </div>
            <div className="footColumn">
                <p className="footHeading">Contact</p>
                <p>hello@foodiehub.com</p>
                <p>+91 98765 43210</p>

            </div>
        </div>
        </>
    )
}
export default Footer;