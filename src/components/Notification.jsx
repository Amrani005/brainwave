import React from 'react'
import { notification1 } from '../assets'
import { notificationImages } from '../constant'

const Notification = ({className,title}) => {
  return (
    <div className={`${className || ''} flex items-center
    p-4 pr-6 bg-n-9/40 gap-5 border border-n-1/10 rounded-2xl `}>
        <img src={notification1} alt="image"
        width={62}
        height={62} />
      <div className='flex-1'>
         <h6 className='font-semibold'>{title} </h6>
         <div className='items-center flex'>
             <ul className='flex'>
                 {notificationImages.map((item,index)=>(
                    <li
                     key={index}
                     className='flex'
                    >
                        <img src={item} alt={item} width={20} height={20} />
                    </li>
                 ))}
             </ul>
             <div className='pl-10 text-n-13'>
                 1m ago
             </div>
         </div>
      </div>
    </div>
  )
}

export default Notification
