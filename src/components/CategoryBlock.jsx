import React from 'react'
import './CategoryBlock.css'
import { Link } from 'react-router-dom'
const CategoryBlock = ({data}) => {
  return (
     <Link to={`/category/${data.cat}`}
      className='eachCategory'
      style={{ backgroundColor: data.color }}
    >
      {data.fullName}
    </Link>
  )
}

export default CategoryBlock