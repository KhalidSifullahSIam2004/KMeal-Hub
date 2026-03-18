import React from 'react'
import './Navbar.css'
import img from '../../assets/food.jpg'

const Navbar = () => {
  return (
    <div className='parent'>
      <div className='left'>
        <img src={img}></img>
        <p>Meal_Hub</p>
      </div>
      <div className='right'>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <li>Orders</li>
        <li>Blogs</li>
      </div>
    </div>
  )
}

export default Navbar
