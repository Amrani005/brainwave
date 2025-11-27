import {collabApps, collabContent, collabText} from '../constant'
import Section from "./Section"
import Button from './Button';
import { brainwaveSymbol, check } from '../assets';

 
const Colaboration = () => {
  return (
    <Section crosses>
       <div className="container grid lg:grid-cols-2 ">
          <div className="max-w-[25rem ">
                 <h1 className=" text-4xl ">AI Chat App for seamless collaboration</h1>

            <ul className="mt-10 max-w-[22rem]  ">
                  {collabContent.map((item)=>(
                   <li className='mt-3  py-3'>
                     <div className="flex items-center">
                       <img src={check} width={24} height={24} alt="check" />
                       <h6 className="pl-5 text-xl">{item.title} </h6>
                     </div>
                     {item.text &&(
                      <p className="text-n-4 ml-10 body-2 mt-3">{item.text} </p>
                     )}
                   </li>
                  ))}
            </ul>
                <div className='mt-10 mt-5'>
                  <Button >Try it Now</Button>
                </div>
           
                 
          
          </div>
              
              <div className='mt-4 body-2 text-n-4 flex-wrap grid '>
               <p> 
                 {collabText}
                </p>


               <div className='relative border left-[50%] flex
                     w-[25rem]  aspect-square border-n-6 rounded-full
                     -translate-x-1/2 scale-75  md:scale-100 lg:mt-20'>
                      <div className='flex w-60 aspect-square m-auto
                        border border-n-6 rounded-full'> 
                          <div className='w-[6rem] aspect-square m-auto 
                              p-[0.2rem] bg-conic-gradient rounded-full'>
                                 <div className='flex items-center justify-center
                                      w-full h-full bg-n-8 rounded-full'>
                                         <img src={brainwaveSymbol} alt="brainwave" width={48} height={48} />
                                 </div>
                          </div>
                      </div>

                      <ul>
                        {collabApps.map((app,index)=>(
                            <li className={`absolute mB-10 top-0 left-[50%]
                               h-[50%] -ml-[1.5rem]  origin-bottom  rotate-${index*45}`} >
                                   
                                   <div className={`relative scale-[1.2] p-2  -mt-5 h-[3.2rem] w-[3.2rem] 
                                    -top-[1.6rem]  -rotate-${index* 45} border rounded-xl
                                    border-n-1/15 `}>
                                     <img src={app.icon} alt={app.title} width={app.width} height={app.height} />
                                   </div>

                            </li>
                        ))}
                      </ul>
               </div>
          </div>
          
        </div>
    </Section>
  )
}

export default Colaboration
