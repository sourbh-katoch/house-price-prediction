import { useState } from 'react'
import './App.css'
import Header from "./assets/Header";
import HousePriceForm from './assets/HousePriceForm';
import Header1 from './assets/Header1';
import Form from './assets/Form';
// import HouseForm from './assets/HouseForm';
function App() {
 

  return (
    <>
    <div className="container">
      <Header1 /><Header />
     <HousePriceForm></HousePriceForm> 
      {/* <Form></Form> */}
    </div>
    </>
  );
}

export default App
