import React from 'react'
import './styles/design1.css';
import "@fontsource/libertinus-math"; // Defaults to weight 400
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
const design1 = () => {
    useGSAP(()=>{
        gsap.to('.hero-text',{
            x:10,
            duration:1,
            ease:'back.inOut',
            stagger:0.3,


        });
    },[])

  return (
    <>
        <div className='hero-text'>Hello We are Learning GSAP with React.</div>
    </>
  )
}

export default design1