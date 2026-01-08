import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  return (
    <div  className='flex flex-col items-center gap-4 py-16 text-gray-800' id='speciality'> 
        <h1 className='text-3xl font-medium'>Find by Speciality </h1>
        <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
        
        {/*
          1. Changed 'overflow-scroll' to 'overflow-x-auto' for better mobile responsiveness.
          2. Added 'px-4' for mobile padding.
          3. Added 'scrollbar-hide' to remove the scrollbar (requires plugin).
        */}
        <div className='flex sm:justify-center gap-4 pt-5 w-full overflow-x-auto px-4 scrollbar-hide'>
            {specialityData.map((item,index)=>(
                <Link onClick={()=>scrollTo(0,0)}
                    // Added 'min-w-[100px] text-center' for uniform item width and centering
                    // Retained your existing hover and transition classes
                    className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500 min-w-[100px] text-center' 
                    key={index} 
                    
                    // *** FIX APPLIED HERE: Corrected template literal from single quotes to backticks ***
                    // Applied URL slug best practice: lowercasing and replacing spaces with hyphens
                    to={`/doctors/${item.speciality.toLowerCase().replace(/\s/g, '-')}`}
                >
                    <img className='w-16 sm:w-24 mb-2' src={item.image} alt={item.speciality} />
                    {/* Added 'whitespace-nowrap' to prevent text wrapping and maintain uniformity */}
                    <p className='whitespace-nowrap'>{item.speciality}</p>
                </Link>
            ))}   
        </div>
    </div>
  )
}

export default SpecialityMenu