import axios from 'axios';
import React, { useEffect, useState } from 'react'

function App() {
  const [products, setProducts] = useState([]);
  const [limitProducts, setLimitProducts] = useState(10);
console.log(setProducts);

  useEffect(() => {
    try{
      const getchAllProducts = async() => {
        const {data} = await axios.get(
          `https://dummyjson.com/products?limit=${limitProducts}`
        );
        setLimitProducts( data.products )
      };
      getchAllProducts();
    }catch(error) {
      console.log('ERROR: ', error.massage);
      
    }
  },[limitProducts]);
console.log(products);

  return (
    <div>
      {products.map((product) => {
        return(
          <h2 key={product.id} className='border p-2 m-2 rounded'>
            {product.id}. {product.title}
          </h2>
        )
      })}
      <button
      className='block border mx-auto px-4 mt-5 py-2'
      onClick={() => {setLimitProducts((prev) => prev + 10)}}>show more</button>
    </div>
  )
}

export default App
  // const [counter, setCounter] = useState(1);
  // const [width, setWidth] = useState(window.innerWidth);

  // useEffect(() => {
  //   const handleResizeWindow = () => {
  //     setWidth(width.innerWidth);
  //   }
  //   window.addEventListener('resize', handleResizeWindow);

  //   return () => {
  //     window.removeEventListener('resize', handleResizeWindow);
  //   };
  // }, [width])
  // // ! Component DidUpdate
  // useEffect(() => {}, [counter]);

  // // * Component WillUnmount
  // useEffect(() => {
  //   return () => {};
  // }, [counter])
    