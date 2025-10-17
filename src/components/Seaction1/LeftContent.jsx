import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Pera from './Pera'
import Arrow from './Arrow'

const LeftContent = () => {
    return (
        <div className=' h-full w-1/3 flex flex-col justify-between'>
            <Pera/>
            <Arrow/>
        </div>
    )
}

export default LeftContent
