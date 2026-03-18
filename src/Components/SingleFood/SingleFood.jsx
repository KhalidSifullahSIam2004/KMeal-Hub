import React from 'react'
import './SingleFood.css'

const SingleFood = ({food, handleCart}) => {
  return (
    <div className='card'>
      <img src={food.strMealThumb} alt="" srcset="" />
      <h1>{food.strMeal}</h1>
      <button onClick={() => handleCart(food)}>Add to cart</button>
    </div>
  )
}

export default SingleFood
