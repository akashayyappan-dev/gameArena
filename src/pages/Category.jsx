import React from 'react'
import { gameCategoryDetails } from '../constants/gameCategories'
import CategoryBlock from '../components/CategoryBlock'
const Category = () => {
    return (
        <div className='categoryBlock'>
            {
                gameCategoryDetails.map((ele, i) => {
                    return <CategoryBlock key={i} data={ele}/>
                })
        }
        </div>
    )
}

export default Category