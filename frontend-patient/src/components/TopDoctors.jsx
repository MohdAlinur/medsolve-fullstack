import React, { useContext } from 'react' // Removed unused 'use' hook
// Assuming 'doctors' is exported from '../assets/assets' 
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';


const TopDoctors = () => {
    const navigate = useNavigate();
    const { doctors } = useContext(AppContext) // Accessing doctors from context
    
    // Function to handle the 'More' button click
    const handleMoreClick = () => {
        // Navigate to a dedicated doctors list page (e.g., '/doctors')
        navigate('/doctors'); 
    };

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
        <h1 className='text-3xl font-medium'>Top Doctors to Book</h1>
        <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
        
        <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0 max-w-7xl'>
            {doctors.slice(0,10).map((item,index) => (
                
                <div 
                    // FIX: Changed single quotes to BACKTICKS (`) for correct template literal usage
                    onClick={()=>navigate(`/appointment/${item._id}`)}
                    
                    // Note: Changed background color to bg-blue-50/70 for better visual match to the image
                    className='rounded-xl overflow-hidden cursor-pointer bg-green-50/70 hover:shadow-xl transition-all duration-300' 
                    key={index}
                >
                    <img className='w-full h-auto object-cover' src={item.image} alt={item.name} />
                    
                    <div className='p-4 text-left'>
                        <div className='flex items-center gap-2 text-sm text-center text-green-600 mb-2'>
                            <p className='w-2 h-2 bg-green-600 rounded-full'></p>
                            <p>Available</p>
                        </div>
                        
                        <p className='font-semibold text-gray-800 text-base'>{item.name}</p>
                        
                        <p className='text-sm text-gray-500'>{item.speciality}</p>
                    </div>
                </div>
            ))}
        </div>
        
        <button 
            // Added onClick handler for the 'more' button
            onClick={()=>{navigate('/doctors'); scrollTo(0,0);}}
            className='mt-4 py-3 px-8 rounded-full bg-green-100 hover:bg-green-200 text-primary font-medium transition-colors'>
            more
        </button>
    </div>
  )
}

export default TopDoctors