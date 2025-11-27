import React from 'react'
import { companyLogos } from '../constant'

const CompanyLogos = ({className}) => {
  return (
    <div className={className}
    >
        <h5 className='flex mb-10 text-center justify-center text-n-1/50'>
          Helping people make a beautiful content.

        </h5>

        <ul className='flex'>
           {companyLogos.map((logo,index)=>(
            <li className='flex flex-1 h-[8.5rem] items-cneter justify-center
            '>
                <img src={logo} alt={logo}
                     width={134} height={28} />
            </li>
           ))}
        </ul>
    </div>
  )
}

export default CompanyLogos
