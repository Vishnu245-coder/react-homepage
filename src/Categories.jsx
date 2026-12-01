import React from "react";
import ReactDOM from "react-dom/client";

import "./App.css"
import "./Categories.css"

function Categories(){
    return(
        <>
        <div className="CategoriesObj">
            <p className="explore">EXPLORE</p>
            <div className="ListObj">
                <h2>Browse by Category</h2>
                <p className="subtitle">something Delicious for every craving.</p>
            </div>
        </div>
        <div className="FoodCard">
            <div className="food-card">
                <img className="ImgStyle" src="https://i.pinimg.com/1200x/ac/7e/fe/ac7efe4b95101b5198096546071d97a4.jpg" alt="Pizza" />
                <p className="FoodText">Pizza</p>
            </div>
            <div className="food-card">
                <img className="ImgStyle" src="https://i.pinimg.com/736x/12/19/2b/12192b9312b0e6f39b3c038638dff455.jpg" alt="Burger" />
                <p className="FoodText">Burger</p>
            </div>
            <div className="food-card">
                <img className="ImgStyle" src="https://i.pinimg.com/736x/87/90/92/879092970fe224f734b11609174f6b95.jpg" alt="Biryani" />
                <p className="FoodText">Biryani</p>
            </div>
            <div className="food-card">
                <img className="ImgStyle" src="https://i.pinimg.com/736x/0e/46/49/0e464966bfab43cf3aed84c1ebd9f51b.jpg" alt="Desert" />
                <p className="FoodText">Desert</p>
            </div>
        </div>
        </>

    )
}
export default Categories;