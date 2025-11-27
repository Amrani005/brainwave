import Section from "./Section"
import { benefits, } from "../constant"
import Arrow from '../assets/svg/Arrow'
import {GradientLight} from './design/Benefits'
import clipPath from '../assets/svg/ClipPath'

const Benefits = () => {
  return (
   <Section >
    <div className='container relative text-3xl xl:text-5xl'>
        <h2>Chat Smarter,Not Harder  
         &nbsp;with&nbsp;Brainwave
         </h2> 

         <div className="flex flex-wrap gap-10 mb-10 mt-10 xl:mt-20 ">
             {benefits.map((item)=>(
               <div  className='relative p-0.5 bg-[length:100%_100%]
                 md:max-w-[24rem] bg-no-repeat  hover:scale-[1.1] transition-[1] hover:transition-[1]  '
                  style={{
                    backgroundImage: `url(${item.backgroundUrl} )`,
                  }}
                 key={item.id}
                >
                  <div className="relative z-2 flex flex-col 
                     pointer-event-none p-[2.4rem] min-h-[22rem] "> 
                     <h5 className="xl:text-2xl mb-5 cursor-pointer">{item.title}</h5>
                     <p className=" text-2xl text-n-3 body-2 xl:mb-10"> {item.text} </p>
                     <div className="flex items-center mt-auto ">
                        <img src={item.iconUrl} alt={item.title}
                        width={48} 
                        height={48}
                        />
                        <p className="text-xl ml-auto ">Explore more</p>
                        <Arrow/>
                     </div>
                  </div>
                    
                    {item.light && <GradientLight/>}
                        <div className="absolute inset-0.5 bg-n-8 opacity-0 transition-opacity hover:opacity-10"
                         style={{
                            clipPath:"urel(#benefits) "
                         }}
                        >
                           {item.imageUrl &&(
                                <img 
                                 src={item.imageUrl}
                                 alt={item.title}
                                 width={380}
                                 height={362}
                                 className="object-cover  w-full h-full"
                                 />
                            )}
                           
                        </div>
                         
                </div>
             ))}
            
         </div>
    </div>
     
   </Section> 
  )
}

export default Benefits
