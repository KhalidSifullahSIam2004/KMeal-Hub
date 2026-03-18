import { Suspense } from 'react';
import './App.css'
import Food from './Components/Food/Food'
import Navbar from './Components/Navbar/Navbar'

const fetchData = async () => {
  const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a');
  return res.json();
}

function App() {

  const foodPromise = fetchData();

  return (
    <>

  <Navbar></Navbar>
  <Suspense fallback={<h1>Loading...</h1>}>
  <Food foodPromise={foodPromise}></Food>
  </Suspense>
    </>
  )
}

export default App
