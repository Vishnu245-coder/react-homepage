import React from "react";
import ReactDOM from 'react-dom/client';
import "./Offers.css";

function Offers(){
    return(
        <>
        <div className="MainOffers">
            <div className="OffersDiv">
                <p className="offerTag">LIMITED TIME OFFER</p>
                <h1>Good food deserves a grea deal!</h1>
                <p>Enjoy 20% OFF on your First Order</p>
                <p className="CouponObj">use code : FIRST20</p>
            </div>
            <div className="OfferObj">
                <h1>20% OFF</h1> 
            </div>
        </div>
        
        </>
    )

}

export default Offers;