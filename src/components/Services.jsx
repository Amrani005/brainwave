import { service1,service2,service3,check } from '../assets'
import { brainwaveServices, brainwaveServicesIcons } from '../constant'
import  Section from './Section'
import Generating from './Generating'
import {PhotoChatMessage,Gradient,VideoBar,VideoChatMessage} from './design/Services'


const Services = () => {
  return (
   <Section>
       <div className='container'>
            <p className='text-4xl max-w-[35rem]  '>Generative AI made for creators</p>
            <p className='body-2 mt-5 text-xl text-n-4 max-w-[50rem]'>Brainewave unlocks the potential of 
                AI-powered application 
            </p>

            
            <div className='relative z-1 flex items-center border rounded-3xl
              mt-10 mb-5 xl:max-w-full border-n-1/10 p-20 overflow-hidden lg:p-80 xl:h-[46rem] h-[39rem] '>
                 
                 <div className='absolute  scale-[1]  w-full h-full left-0 top-0 md:w-3/5
                     xl:w-auto'>
                   <img
                     width={800}
                      height={730}
                      src={service1}
                     alt="smartest AI" 
                     className='h-full w-full pr-20  object-cover md:object-right '
                   />
                 </div>

                 <div className=' relative xl:max-w-[17rem] ml-auto z-1 '>
                       <h4 className='h4 mb-5'>smartest AI</h4>
                       <p className='body-3 text-n-3 mb-[3rem] '>Brainwave unlocks the potential of AI-powered 
                        applications
                       </p>
                       <ul className='body-2 '>
                           {brainwaveServices.map((item,index) => (
                            <li className='flex mt-8 border-n-6 py-5 border-t'>
                               <img   className=' mr-5 scale-[1.3] ' src={check} />
                               <p className='body-2'> {item} </p>
                            </li>
                               
                           ))}
                       </ul>
                      
                 </div> 
                 <Generating className='absolute rounded-[3rem]  left-4 right-4
                  bottom-4 border-n-1/10 border lg:left-1/2 
                  lg:-translate-x-1/2  lg:bottom-8' />
                  
                  
            </div>
                    <div className='relative z-1 grid gap-5 lg:grid-cols-2'>
                         <div className='relative min-h-[39rem] border  
                            border-n-1/10 scale-[1] rounded-3xl overflow-hidden  '>
                              <div className='absolute inset-0  '>
                                <img 
                                  src={service2} 
                                  alt="robot"
                                  width={530}
                                  height={550} 
                                  className='h-full w-full object-cover  '
                                />
                              </div> 
                              <div className=' xl:mt-[50rem] relative justify-end mt-[30rem] ml-5'>
                                <h4 className='text-5xl mb-7 font-semibold'>Photo editing</h4>
                                <p className='body-3 text-n-3 -mb-3 mb-[3rem] font-semibold '>
                                  Automatically enhance your photos using our AI app's photo
                                  editing feature. Try it now!
                                </p>
                              </div> 
                             <PhotoChatMessage/>
                                  
                                  

                          </div>

                              <div className='bg-n-7 h-[%]  py-20 border flex flex-col rounded-3xl 
                                 lg:min-h-[46rem]  p-4 mt-8 border-n-1/10 xl:px-14'>
                              <h4 className='font-bold text-4xl mb-8 '>Video generation</h4>
                              <p className='text-n-3 mb-5'  >The world's most powerful AI photo and video art 
                                generation engine. What will you create?
                              </p>

                              <ul className='  flex items-center justify-between'>
                                 {brainwaveServicesIcons.map((item,index)=>(
                                     <li key={index} className={`xl:mt-15 xl:scale-[1.3] rounded-2xl flex items-center justify-center${index === 2 
                                      ? " w-[3rem] h-[3rem] xl:p-[0.1rem]  p-0.25 xl:p-6 bg-conic-gradient  xl:w-[4.5rem] xl:h-[4.5rem] "
                                      :"flex w-12 h-12 p-3 xl:p-4 bg-n-6 md:w-15 md:h-15 " }`} >

                                        <div className={index === 2 ? 'flex items-center bg-n-7 pl-[0.7rem] xl:pl-[1.4rem] rounded-[1rem] w-full h-full':''}>
                                          <img 
                                          src={item}
                                          className='scale-[1.3] '
                                          alt={item}
                                          />
                                        </div>
                                     </li>
                                 ))}
                              </ul>
                              
                              <div className='xl:mt-20 relative mt-8 border 
                                border-n-1/10 rounded-xl overflow-hidden -mb-15  xl:scale-[1.2] '>
                                <img src={service3} 
                                 alt="scary robot"
                                 className='w-full h-full object-cover xl:mt-10'
                                />
                                <VideoChatMessage/>
                                <VideoBar/>
                              </div>

                          </div>
                            
                           <Gradient/>

                    </div>
                   
       </div>
   </Section>
  )
}

export default Services
