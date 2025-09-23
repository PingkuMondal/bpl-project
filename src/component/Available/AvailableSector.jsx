import React, { use } from 'react';
import PlayerCard from '../Card/Playercard';



const AvailableSector = ({ fetchPromise,setAvailableDollar,availableDollar }) => {
  const playerData = use(fetchPromise);
  console.log(playerData);

  return (
    <>
    <div className="grid grid-cols-3 gap-4">
      {playerData.map(players => <PlayerCard availableDollar={availableDollar} setAvailableDollar={setAvailableDollar} players={players}></PlayerCard> )
     
       
      }
      </div>
    </>

  );
};

export default AvailableSector;
