import React from 'react'
import Section from './Section'
import { socials } from '../constant'

const Footer = () => {
  return (
    <Section crosses className='!px-0 !py-10'> 
        <div className='container flex 
        justify-center  items-center sm:justify-between  gap-10  sm:flex'>
               <p>{new Date().getFullYear()}. All rights deserved. </p>

               <ul className='flex gap-5 flex-wrap'>
                {socials.map((item)=>(
                    <a 
                     href={item.url}
                     key={item.id}
                     target='_blank'
                     className='flex items-center justify-center w-10 h-10 bg-n-7
                     rounded-full transition-color hover:bg-n-6'
                    >
                        <img src={item.iconUrl} alt={item.title} width={16}
                        height={16} />
                    </a>
                ))}
               </ul>
        </div>
    </Section>
  )
}

export default Footer
