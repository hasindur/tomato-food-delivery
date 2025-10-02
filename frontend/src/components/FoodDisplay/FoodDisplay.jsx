import React, { useContext } from 'react'
import './FoodDisplay.css'
import Header from '../Header/Header'
import { StoreContext } from '../context/StoreContext'
import ExploreMenu from '../ExploreMenu/ExploreMenu'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category }) => {
    const { food_list } = useContext(StoreContext);

    return (
        <div className='food-display'>
            <h2>Top Picks</h2>
            <div className="food-display-list">
                {food_list.map((item, index) => (
                    <FoodItem
                        key={index}
                        id={item.id}
                        name={item.name}
                        image={item.image}
                        price={item.price}
                        description={item.description}
                    />
                ))}
            </div>
        </div>
    )
}

export default FoodDisplay
