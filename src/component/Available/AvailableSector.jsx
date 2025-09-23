import React, { use } from 'react';

const AvailableSector = ({ fetchPromise }) => {
  const playerData = use(fetchPromise);
  console.log(playerData);

  return (
    <>
    <div className="grid grid-cols-3 gap-4">
      {playerData.map(players => (
        <div className='border-2 border-red-500 p-4 rounded-4xl'>
             <h1 key={players.id}>hello world: {players.player_name}</h1>
        <img className="w-full h-[250px] object-cover rounded-4xl p-4" src={players.player_image} alt="" />
        <button className='btn'>choose player</button>
        <p>price : <span>{players.price}</span></p>
        <p>rating : {players.rating}</p>
        <p>playing-role :{players.playing_role}</p>
        </div>
       
      ))}
      </div>
    </>

  );
};

export default AvailableSector;
