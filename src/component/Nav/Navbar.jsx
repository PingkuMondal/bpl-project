import React from 'react';

const Navbar = ({availableDollar}) => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex btn">
   <button> coin : <span>{availableDollar}</span></button>
  </div>
</div>
        </div>
    );
};

export default Navbar;