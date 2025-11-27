import { smallSphere, stars } from "../assets"
import Section from "./Section"
import { BackgroundCircles,BottomLine,Gradient } from './design/Hero'
import brackets from '../assets/svg/Brackets'
import PricingList from './PricingList'
import {LeftLine,RightLine} from './design/Pricing'


const Pricing = () => {
  return (

    <Section className='overflow-hidden'>
      <div className="containere-2 relative">
        <div className=" flex mt-10 mb-[6.5rem]  
          justify-center lg:flex">
           <img src={smallSphere} className="relative  z-1" width={255} height={255} />

           <div className="absolute ">
             <img src={stars} className="w-full h-full " />
           </div>
                 
              
        </div>
            
            <div className="flex  lg:justify-center uppercase font-semibold  text-n-4 mb-5">
              
              {brackets("left")}
              <p className="pr-2 pl-2"> Get started  with Brainwave</p>
              {brackets("right")}
              
            </div>

           <div className="  text-4xl mb-1 lg:text-center lg:text-5xl">
              <p >Pay once, use forever </p> 
           </div>
            
            <div className="mt-10">
              <PricingList/>
              
              
            </div>

            <div className="justify-center flex mt-10">
               <a className="text-s font-code" href="pricing">
                See the full details</a>
            </div> 
           
          
      </div>
        
    </Section>
  )
}

export default Pricing
