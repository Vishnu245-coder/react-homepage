import React from "react";
import ReactDOM from "react-dom/client";

import "./Foodcard.css";

function FoodCard(){
    return(
        <>
        <div className="CategoriesObj">
            <p className="explore">CUSTOMER FAVOURITES</p>
            <div className="ListObj">
                <h2>Popular Dishes</h2>
                <p className="subtitle">Fresh Picks,loved by everyone</p>
            </div>
        </div>
        <div className="CardsObj">
            <div className="FoodCardObj food-card1">
                <img className="ImgObj" src="https://i.pinimg.com/1200x/ac/7e/fe/ac7efe4b95101b5198096546071d97a4.jpg" alt="Pizza" />
                <div className="NamePriceObj">
                    <p>Margherita Pizza</p>
                    <p className="price">₹249</p>
                </div>
                <p className="dishDesc">Classic Cheese & tomato</p>
                <hr></hr>
                <div className="RatingObj">
                    <p>⭐4.5</p>
                    <p>20-25 Min</p>
                </div>
            </div>
            <div className="FoodCardObj food-card1">
                <img className="ImgObj" src="https://i.pinimg.com/736x/12/19/2b/12192b9312b0e6f39b3c038638dff455.jpg" alt="Burger" />
                <div className="NamePriceObj">
                    <p>Cheese Burger</p>
                    <p className="price">₹149</p>
                </div>
                <p className="dishDesc">Juicy and Full of Flavour</p>
                <hr></hr>
                <div className="RatingObj">
                    <p>⭐4.3</p>
                    <p>20-25 Min</p>
                </div>
            </div>
            
            <div className="FoodCardObj food-card1">
                <img className="ImgObj" src="https://i.pinimg.com/736x/87/90/92/879092970fe224f734b11609174f6b95.jpg" alt="Biryani" />
                <div className="NamePriceObj">
                    <p>Chicken Biryani</p>
                    <p className="price">₹299</p>
                </div>
                <p className="dishDesc">Aromatic Dum biryani</p>
                <hr></hr>
                <div className="RatingObj">
                    <p>⭐4.8</p>
                    <p>30-35 Min</p>
                </div>
            </div>
            <div className="FoodCardObj food-card1">
                <img className="ImgObj" src="https://i.pinimg.com/736x/0e/46/49/0e464966bfab43cf3aed84c1ebd9f51b.jpg" alt="Pizza" />
                <div className="NamePriceObj">
                    <p>Chocolate Brownie</p>
                    <p className="price">₹99</p>
                </div>
                <p className="dishDesc">Rich & fudgy Delight</p>
                <hr></hr>
                <div className="RatingObj">
                    <p>⭐4.6</p>
                    <p>15-20 Min</p>
                </div>
            </div>
        </div>
        
        </>
    )
}

export default FoodCard;