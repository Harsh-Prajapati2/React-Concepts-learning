import React, { useRef } from 'react';
import gsap from 'gsap';
// Make sure you npm install @gsap/react and import it like this
import { useGSAP } from '@gsap/react'; 
import './styles/HeroSection.css';

const HeroSection = () => {

  useGSAP(() => {
    gsap.to('#blue-box',{
      x: 550,
      y:200,
      duration: 2,
      repeat:-1,
      yoyo: true,
      ease:'back.inOut',
      rotation:360,
      borderRadius:'25%'
    })
    gsap.to('#red-box',{
      x: -500,
      y:-200,
      duration: 3,
      repeat:-1,
      yoyo: true,
      ease:'back.inOut',
      rotation:360,
      borderRadius:'50%',
    })
    gsap.to('#white-box',{
      x:-550,
      y:180,
      duration: 4,
      repeat:-1,
      yoyo: true,
      ease:'back.inOut',
      rotation:360,
      borderRadius:'100%'
    })
  },[]);

  return (
    // 4. Attach the ref to the section
    <section className="hero-container" >
      {/* <div className='hero'></div> */}
      <div className='hero-text'>
        Hello We are learning GSAP with React and we are having fun doing it!
      </div>

      <div id="blue-box"></div>
      <div id="red-box"></div>
      <div id="white-box"></div>

    </section>
  );
};

export default HeroSection;