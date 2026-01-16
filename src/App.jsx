// import React from 'react'
// import Hero from './components/Hero'
// import Shopping from './components/Shopping'
// import Newarrivals from './components/Newarrivals'
// import Navbar from './components/Navbar'
// import Banner from './components/Banner'
// import TopDemanded from './components/TopDemand'
// import RecentSearched from './components/RecentSearched'
// import AppDownloadBanner from './components/App'
// import Footer from './components/Footer'
// import { Route, Routes } from 'react-router-dom'
// import Allproducts from './components/Allproducts'

// const App = () => {
//   return (
//     <div >
//       <Navbar/>

//       <Hero/>
//       <Shopping/>
//       <Newarrivals/>
//        <Banner/>
//        <TopDemanded/>

//        <RecentSearched/>
//        <AppDownloadBanner/>
//        <Footer/>

//        <Routes>
//         <Route path="/seeall" element={<Allproducts/>}/>
//        </Routes>

//     </div>
//   )
// }

// export default App

import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Home from "./Pages/Home";
import Allproducts from "./component/AllProducts";
import AppDownloadBanner from "./component/AppDownloadBanner";
import Cart from "./component/Cart";
import Wishlist from "./component/Wishlist";
import ProductDetails from "./component/ProductDetails";

const App = () => {
 
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/seeall" element={<Allproducts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/product/:id" element={<ProductDetails />} />

      </Routes>
      <AppDownloadBanner />
      <Footer />
    </>
  );
};

export default App;