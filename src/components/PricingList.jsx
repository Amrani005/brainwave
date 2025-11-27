import {pricing} from '../constant'
import Button from './Button'
import { check } from '../assets'


const PricingList = () => {
  return (
    <div className='flex h-full gap-[4rem] max-lg:flex-wrap justify-center
    '>
      {pricing.map((item) =>(
        <div id={item.id} className='w-[19rem] max-lg:w-full  px-6
         bg-n-8 border border-n-6 rounded-[2rem] lg:w-auto lg:mt-28 
         even-:py-14 odd:py-8 [&>h4]:first:text-color-2 [&>h4]:even:text-color-1 
         [&>h4]:last:text-color-3 '
        >
            <h4 className='h4 mb-4 pt-10'>{item.title}</h4>
            <p>{item.description} </p>

            <div className='flex item-center  mt-10 '>
                {item.price &&(
                    <>
                      <div className='h3'>$</div>
                      <div className='text-[5.5rem] font-bold '>{item.price} </div>
                    </>
                )}  
                  
            </div>
                   <Button className='w-full  mb-6 mt-6'>
                        {item.price ? 'Get started' : 'Contact us'}
                    </Button>
                    <ul>
                        {item.features.map((features,index)=>(
                            <li key={index} className='flex items-start py-5
                            border-t border-n-6' >
                                 <img src={check} alt="Check" width={24} height={24} />
                                 <p className='body-2 ml-4'>{features}</p>
                            </li>
                        ))}
                    </ul>
        </div>
      ))}
    </div>
  )
}

export default PricingList
