import React from "react";
import ReactDOM from 'react-dom/client'
import "./NavBar.css";

function NavBar(){
    return (
        <>
        <div className="HeaderObj">
            <h3 className="logo">Fullstack Foodie<span className="logoSpan">Hub.</span></h3>
            <nav className="NavObj">
                <a className="navLink" href="#">Home</a>
                <a className="navLink" href="#">Menu</a>
                <a className="navLink" href="#">Offers</a>
                <a className="navLink" href="#">About</a>
            </nav>
            <button className="HeaderButton" type="submit">Login</button>
        </div>
        </>
    )
}
export default NavBar;