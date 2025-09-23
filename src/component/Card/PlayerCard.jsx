import React, { useState } from 'react';

const PlayerCard = ({players,setAvailableDollar,availableDollar}) => {
    const [isSelected,setIsSelected]=useState(false)

    const handleButton = (playerBtn)=>{
const purBalance= parseInt(playerBtn.price.split(",").join("").split("USD").join(""))
if( availableDollar<purBalance) {
   alert("your dollar is low")
return
}
setIsSelected(true)   
setAvailableDollar(availableDollar-purBalance) 

           
    }
    return (
          <> <div className='border-2 border-red-500 p-4 rounded-4xl'>
             <h1 key={players.id}>hello world: {players.player_name}</h1>
        <img className="w-full h-[250px] object-cover rounded-4xl p-4" src={players.player_image} alt="" />
       
        <p>price : <span>{players.price}</span></p>
        <p>rating : {players.rating}</p>
        <p>playing-role :{players.playing_role}</p>

         <button disabled={isSelected} onClick={()=>{handleButton(players)}} className='btn'>{isSelected===true?"Selected" : "Choose player"}</button>
        </div>
    </>
    );
};

export default PlayerCard;