import React, { use, useState } from 'react'
import SingleFood from '../SingleFood/SingleFood';
import './Food.css'
import Cart from '../Cart/Cart';
  import { ToastContainer, toast } from 'react-toastify';

const Food = ({foodPromise}) => {
    const foodsObject = use(foodPromise);
    const foods = foodsObject.meals;

    const [cart, setCart] = useState([]);

    const handleCart = (food) => {
        setCart([...cart,food]);
    }


    const handleOrder = () => {
      setCart([]);
      toast('We successfully place the order');

    }
    
  return (  
    <div className='food-parent'>
      <div className='cards'>
        {
          foods.map(food => <SingleFood handleCart={handleCart} food={food} key={food.idMeal}></SingleFood>)
        }
      </div>

      <div className='cart-div'>
        <h1>Cart</h1>
        <Cart cart={cart}></Cart>
        <ToastContainer />
        <button onClick={handleOrder}>Order</button>
      </div>
    </div>
  )
}

export default Food
