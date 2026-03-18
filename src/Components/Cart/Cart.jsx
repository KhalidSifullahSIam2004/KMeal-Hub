import React from 'react'

const Cart = ({cart}) => {
  return (
    <div>
      {
        cart.map(singleCart => <h1>{singleCart.strMeal}</h1>)
      }
    </div>
  )
}

export default Cart
