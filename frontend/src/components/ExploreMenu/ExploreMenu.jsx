import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets.js'

const ExploreMenu = ({ category, setCategory }) => {

    return (
        <div className="explore-menu" id='explore-menu'>
            <h1>Explore Our Menu</h1>
            <p className="explore-menu-text">Explore our menu and discover a variety of authentic Italian dishes, crafted with fresh ingredients and traditional recipes</p>
            <div className="explore-menu-list">
                {menu_list.map((item, index) => {
                    return (
                        <div onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)} key={index} className="explore-menu-list-item">
                            <img className={category === item.menu_name ? "active" : ""} src={item.menu_image} alt="menu item" />
                            <p>{item.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
        </div>
    )
}

export default ExploreMenu