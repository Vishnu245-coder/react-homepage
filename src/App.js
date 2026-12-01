// import logo from './logo.svg';
// import './App.css';
import React from "react";
import ReactDOM from "react-dom/client";
import NavBar from "./NavBar";
import Banner from "./Banner";
import Categories from "./Categories";
import FoodCard from "./Foodcard";
import Offers from "./Offers";
import Footer from "./Footer";


function App() {
  return (
    <>
    <NavBar />
    <Banner />
    <Categories />
    <FoodCard />
    <Offers />
    <Footer />
    </>
  )
}

export default App;
