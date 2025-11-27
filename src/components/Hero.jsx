import Section from './Section'
import { curve, heroBackground } from '../assets'
import Button from './Button'
import { robot } from '../assets'
import { BackgroundCircles,BottomLine,Gradient } from './design/Hero'
import { heroIcons} from '../constant'
import { ScrollParallax } from 'react-just-parallax'
import { useRef } from 'react'
import Generating from './Generating'
import Notification from './Notification'
import CompanyLogos from './CompanyLogos'

const Hero = () => {
    const parallaxRef = useRef(null);
  return (
    <Section
      className='pt-[12rem] -mt-[5.25rem] '
      crosses
      crossesOffset="lg:translate-y-[5.25rem]"
      customPaddings
      id='hero'
    >
       <div className='container relative ' ref={ScrollParallax}>
           <div className='relative text-center  mx-auto z-1 max-w-[62rem]
              mb-[4rem] md:mb-20 lg:mb-[6rem]  '>
                <h1 className='mb-6 h1 text-6xl  '>
                    Explore the Possibilities  of&nbsp;AI&nbsp;Chatting with {''}
                    <span className=' xl:pt-5 inline-block relative'>
                        Brainwave{""} 
                        <img src={curve} alt="Curve" 
                            className='absolute w-full xl:mt- top-full left-0' 
                            height={28}
                            width={624}       
                        />
                    </span>
                </h1>

                <p className=' text-xl mb-10 mt-10 text-n-1/50 z-50'>
                    Unleach the power of AI within Brainwave. Upgrade your 
                    productivity with Brainwave, the open AI chat app. 
                </p>
                  <Button  href='/pricing' white>
                      Get started
                  </Button>
           </div>

            <div className='relative max-w-[23rem] mx-auto md:max-w-5xl
             xl:mb-24  '>
                
                <div className='relative z-1 p-0.5 scale-[1] rounded-[1rem]  mx-auto bg-conic-gradient  '>
                 <div className='relative bg-n-8 rounded-[0.9rem]  '>
                  <div className='  bg-n-10 rounded-t-[0.9rem] '>
                       <div className=' aspect-[33/40] rounded-b-[0.3rem]
                         overflow-hidden md:aspect-[688/490] lg:aspect-[1024/490]'>    
                          <img src={robot} 
                             alt="AI"
                             className='  scale-[1.7] translate-y-[5%]
                              md:scale-[1] md:translate-y-[10%] lg:-translate-y-[20%] '
                             width={1024}
                             height={490}
                            />
                                   
                            <Generating className='absolute rounded-[3rem]  left-4 right-4
                            bottom-15 md:left-1/2 md:right-auto md-bottom-8
                            md:w-[31rem] md:-translate-x-1/2  ' />

                            <ScrollParallax isAbsolutelyPositioned>
                                <ul className='hidden absolute -left-[4.5rem] 
                                bottom-[7.5rem] px-1 py-1 bg-n-9/40 backdrop-blur
                                border border-n-1/10 rounded-2xl xl:flex '>
                                     {heroIcons.map((icon,index) =>(
                                        <li className='p-5 '>
                                           <img src={icon} alt={icon}
                                           width={24} height={25} className='cursor-pointer'/>
                                        </li>
                                     ))}
                                </ul>
                            </ScrollParallax>
                            
                            <ScrollParallax isAbsolutelyPositioned>
                                   <Notification
                                      className='hidden absolute right-[2.5rem] 
                                     bottom-[11rem] w-[18rem]  xl:flex'
                                     title='Code generators'
                                   />
                            </ScrollParallax>
                        </div>
                    </div>
                    <Gradient/>
                 </div>
               </div>
                  <div className='absolute -top-[54%] left-1/2 w-[234%] 
                  -translate-x-1/2 md:-top-[45%] md:w-[138%] lg:-top-[104%] 
                   '>
                        <img src={heroBackground} alt="hero"
                            className='w-full translate-y-3'
                             width={1440}
                             height={1800}
                       />
                  </div>
                  <BackgroundCircles/>
           </div>
            <CompanyLogos className=' hidden relative mt-20 z-10 lg:block'/>
       </div>
      
      <BottomLine/>
      
    </Section>
  )
}

export default Hero
