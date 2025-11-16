import React from 'react'
import './NavBar.css';
const NavBar = () => {
  return (
    <nav>
            <img src="/gameArena.ico" alt="" className='navIcon'/>
            <div className="menus">
                <div>Catagories</div>
                <div>Favorites</div>
            </div>
    </nav>
  )
}

export default NavBar