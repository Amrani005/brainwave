import brackets from '../assets/svg/Brackets';
import { roadmap } from '../constant';
import Section from './Section';
import { grid, loading, loading1 } from '../assets';
import { check2 } from '../assets';
import Button from './Button';


const Roadmap = () => {
  return (
    <Section className='overflow-hidden' id="roadmap">
       <div className='container md:pb-10'>
          <div className="flex  justify-center uppercase font-semibold  text-n-4 mb-5">
              
              {brackets("left")}
              <p className="pr-2 pl-2"> Ready to get started</p>
              {brackets("right")}
              
            </div>
            <p className='h1 font-bold  text-center'>What w'ere working on</p>

            <div className='relative mt-15 gap-6 grid md:grid-cols-2  md:gap-4
              md:pb-[7rem]'>
                {roadmap.map((item) => {
                   const status = item.status === 'done' ? 'Done' : 'In progress';
                   
                   return(
                    <div key={item.id} className={`md:flex even:md:translate-y-[7rem] p-0.25 rounded-[2.5rem]
                     ${item.colorful ? 'bg-conic-gradient' : 'bg-n-6'}`}
                     > 
                           <div className='relative p-8 bg-n-8 rounded-[2.3475rem ]
                            overflow-hidden w-full  '
                           >
                              <div className='absolute top-0 left-0 max-w-full'>
                                <img 
                                  src={grid}
                                  className='w-full'
                                  width={550}
                                  height={550}
                                  alt='Grid'
                                />
                              </div>
                              
                              <div className='relative z-10'>
                                   <div className='flex-wrap items-center  justify-between max-w-[30rem]
                                    mb-8'>
                                          {item.date}

                                          <div className='flex  items-center ml-14 mr-14 px-2 py-1 bg-n-1 
                                          rounded text-n-8 '>
                                            <img 
                                              src={item.status === "done"? check2 
                                               :loading1}
                                               className='mr-2.5'
                                               width={16}
                                               height={16}
                                               alt={status}
                                            />
                                            <div className='tagline'>
                                              {status}
                                            </div>
                                          </div>
                                          <div className=' relative ml-5  mb-10 mt-5 -my-10 -mx-15'>
                                                <img src={item.imageUrl}
                                                    alt={item.title}
                                                   className='w-full'
                                                   width={630}
                                                   height={420}
                                                />
                                          </div>
                                          <h4 className='h4 mb-4'>{item.title} </h4>
                                          <p className='body-2 text-n-4'>{item.text} </p>
                                   </div>
                              </div>
                           </div>
                    </div>
                   )
                })}

            </div>
            <div className='items-center justify-center flex mt-20'>
                <Button>Get Roadmap</Button>
            </div>
            
       </div>
    </Section>
  )
}

export default Roadmap
