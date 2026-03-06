import React, { Fragment } from 'react'
import sliderImage from '../assets/slider_new.jpg'
import AnimatedTitles from './utils/AnimatedTitles'
import { FaFacebook } from 'react-icons/fa'
import { BsTwitterX, BsWhatsapp } from 'react-icons/bs'
import { LiaLinkedin } from 'react-icons/lia'

const Hero = () => {
  return (
    <Fragment>
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-16 text-center"
      >
        <div className="absolute inset-0 bg-cover bg-center z-10"
          style={{ backgroundImage: `url(${sliderImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>

        </div>
        <div className='absolute inset-0'></div>
        
        
        {/* {content} */}
        <div className='relative z-10 container px-6 flex flex-col md:flex-row item-center'>
            <div className='flex-1 text-center md:text-left'>
                <h3 className='text-lg capitalize tracking-wide text-cyan-300 font-light'>
                  I'm Dahmmy
                </h3>
                <AnimatedTitles />
               <p className='text-white font-light max-w-xl mt-4'>I create beautiful, functional website and application with modern technologies. Let's work together your ideas to life </p>
                <div className='mt-6 flex flex-wrap gap-4 text-sm text-white font-medium'>
                  <span className='px-4 py-2 bg-white/10 backdrop-blur-md rounded-full'>Web Design</span>
                 <span className='px-4 py-2 bg-white/10 backdrop-blur-md rounded-full'>Front-end Developer</span>
                 <span className='px-4 py-2 bg-white/10 backdrop-blur-md rounded-full'>Mobile Developer</span>

                 </div>
                 <div className='flex gap-5 mt-8 justify-center md:justify-start'>
                  <button className='p-3 bg-white/10 cursor-pointer rounded-full hover:bg-teal-400 transition-colors '>
                    <FaFacebook />
                  </button>
                  <button className='p-3 bg-white/10 cursor-pointer rounded-full hover:bg-teal-400 transition-colors '>
                    <BsWhatsapp />
                  </button>
                  <button className='p-3 bg-white/10 cursor-pointer rounded-full hover:bg-teal-400 transition-colors '>
                    <LiaLinkedin />
                  </button>
                  <button className='p-3 bg-white/10 rounded-full cursor-pointer hover:bg-teal-400 transition-colors '>
                    <BsTwitterX />
                  </button>

                 </div>
                 <div className='mt-8 flex flex-col sm:flex-row gap-4'>
                      <button className='cursor-pointer px-6 py-1 text-sm rounded-full bg-gradient-to-r from-teal-400 to-teal-700 font-light text-white hover:opacity-70 transition-opacity'>View My Works</button>
                      <button className='cursor-pointer px-6 py-1 text-sm rounded-full bg-white/10 backkdrop-blur-md font-light text-white hover:opacity-70 transition-opacity'>Download CV</button>
                 </div>
            </div>
        </div>

      </section>
    </Fragment>
  )
}

export default Hero