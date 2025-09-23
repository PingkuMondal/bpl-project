

import { Suspense, useState } from 'react'
import './App.css'
import AvailableSector from './component/Available/AvailableSector'
import Navbar from './component/Nav/Navbar'
import SelectedSector from './component/Selected/SelectedSector'


const fetchData=async()=>{
  const res= await fetch("/player.json")
  return res.json()
}


const fetchPromise = fetchData()
function App() {



 const [Toggle,SetToggle]=useState(true)
 const [availableDollar,setAvailableDollar]=useState(2000000)

  return (
    
    <>
    
    
   
     
     <Navbar availableDollar={availableDollar}></Navbar>
      <div className="flex justify-between">
      <h1>available players</h1>
      <div>
        <button onClick={()=>SetToggle(true)} className={`btn ${Toggle===true?"bg-red-400":""}`}>available</button>
      <button onClick={()=>SetToggle(false)} className={`btn ${Toggle===false?"bg-red-400":""}`}>selected</button>
      </div>
    </div>
     

     {
    Toggle===true?<Suspense fallback={<div>Loading...</div>} ><AvailableSector availableDollar={availableDollar} setAvailableDollar={setAvailableDollar} key={fetchData.player_name}  fetchPromise={fetchPromise}></AvailableSector></Suspense>
     : <SelectedSector></SelectedSector>
     }

     

    


    </>
  )
}

export default App
