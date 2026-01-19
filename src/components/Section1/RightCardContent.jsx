import React from 'react'

const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
        <h2 className='bg-white text-2xl font-bold rounded-full h-14 w-14 flex justify-center items-center'>{props.id}</h2>
        <div>
            <p className='text-shadow-2xs text-xl leading-relaxed text-white mb-4'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nostrum rem officiis iste dolor distinctio error.</p>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>

      </div>
  )
}

export default RightCardContent
