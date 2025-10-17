import React from 'react'
import 'remixicon/fonts/remixicon.css'
const Cards = (props) => {

    console.log()
  return (
    <div className=' h-full w-60  rounded-4xl overflow-hidden relative shrink-0'>
            <img className='h-full w-full object-cover' src={props.deta.img}alt="" />
            <div className=' h-full w-full  absolute top-0 left-0 p-6 flex flex-col justify-between' >
                <h2 className='bg-white w-10 h-10 flex justify-center items-center rounded-full text-xl font-semibold'>{props.id+1}</h2>
                <div>
                    <p className=' text-white text-lg mb-5'>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat nemo ut totam incidunt dicta eius?
                    </p>
                    <div className='flex'>
                        <button className='bg-black text-white px-7 py-3 rounded-full text-ml mr-5'>{props.deta.tag}</button>
                    <button className='bg-black text-white px-7 py-3 rounded-full'><i className="ri-arrow-right-line"></i></button>
                    </div>               
                </div>
            </div>
        </div>
  )
}

export default Cards
