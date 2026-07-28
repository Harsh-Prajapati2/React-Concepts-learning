import React, { useRef } from 'react'
import './style.css'
import {useGSAP} from '@gsap/react';
import { gsap } from 'gsap/gsap-core';
import { SplitText } from 'gsap/all';
gsap.registerPlugin(SplitText);

const Solution = () => {
    

    
    useGSAP(()=>{

        SplitText.create('.title',{
            type:'words',
            charsClass:'letter',
            wordsClass:'word',
        })
        gsap.from('.title .letter',{
            rotate:360,
            x:200,
            y:-200,
            opacity:0,
            ease:'circ.inOut',
            stagger:0.05,
        })
        gsap.to('.title .word',{
            rotate:0,
            x:100,
            y:100,
            textShadow:'10px 10px 10px #bb0000',
            ease:'circ.inOut',
            stagger:0.05,
        })
    },[]);
  return (
    <>
        <div>
            <h1 className='title' >
                GSAP
                <br />
                TWEEN
            </h1>
        </div>
    </>
  )
}

export default Solution