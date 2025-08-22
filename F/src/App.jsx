// import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
 import './App.css'
// import axios from "axios";

//  function App() {
//    //products ko change krne ke liye setProducts use hoga
//    const [products,setProducts]= useState({});
// //   //useEffect me jb bhi variable (jo dependency hoti hai like products) change hoga to ui me changes honge //if only empty array is given as dependency then only at starting changes occur and if nothing present then for every render changes occurs in ui
//   useEffect(()=>{
//   const fetchData=async ()=>{
//      const response = await axios.get("https://fakestoreapi.com/products");
//        setProducts();
//        setProducts(response.data);
//      }
//      fetchData();

// //   },[])
// //   return (
//            <>
//            <div>
// //       <h2>Welcome</h2>
// //       {products.map((pro)=>{
// //         return (
// //           <div>
// //           <h2>{pro.title}</h2>
// //           <img src={pro.image} />
// //           </div>
// //         );
// //       })}
// //     </div>
//            </>
// //     
// //   )
// // }

// export default App
//  // variable se ui me changes nhi hote state se hote hai



import { useEffect } from "react";
import { useState } from "react";
import axios from 'axios';
function App() {
    const [product, setProduct] = useState([]);
    useEffect(() => {
      const fethcData= async ()=>{
        const res=await axios.get("http://localhost:3000/api/products");
        setProduct(res.data);
      }
      fethcData();
    }, [product]);
    return (
        <>
            <div >
              {product.map((pro)=>{
                return (
                  <div>
                    <h2>{pro.title}</h2>
                    <img src={pro.image}/>
                  </div>
                )
              })}
            </div>
        </>
    );
}

export default App;