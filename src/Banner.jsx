import React from "react";
import ReactDOM from "react-dom/client";
import "./Banner.css";

function Banner(){
    return(
        <>
        <div className="BannerObj">
            <div className="BannerContent">
                <p className="tagline">Good Food, Good Mood.</p>
                <h1 className="title">Delicious Food, <br/>delivered to your door!</h1>
                <p className="description">Discover your favourite meals from the best reataurent around you.</p>
                <search className="SearchObj">  
                    <input className="searchInput" type="search" id="site-search" name="q" placeholder="Search..." required />
                    <button className="searchButton" type="submit">Search</button>
                </search>
            </div>
            <img className="food-img food-card1" src="https://i.pinimg.com/736x/af/10/2a/af102ad48189cf7d177acc76957bb698.jpg" alt="Pizza"></img>
        </div>
        
        </>
    )
}

export default Banner;