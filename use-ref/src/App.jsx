import { useState,useRef, useEffect } from 'react'
import './App.css'

// function App() {
//   let ref = useRef(0);

//   function handleClick() {
//     ref.current = ref.current + 1;
//     alert(`You Clicked Button ${ref.current} times.`);
//   }
//   useEffect(()=>{
//     console.log("button clicked");
//   },[ref.current]);
//   return (
//     <>
//       <button onClick={handleClick}>
//         Click Me!
//       </button>
//     </>
//   )
// }

// export default App


function App() {
  const [isPlaying,setIsPlaying] = useState(false);
  let ref = useRef(null);
  const [ status,setStatus] = useState('Pause')
  function handleClick(){
    if(isPlaying){
      ref.current.pause();
      setIsPlaying(false);
      setStatus('Pause')
    }else{
      ref.current.play();
      setIsPlaying(true);
      setStatus('Play')
    }
  }
  return (
    <>
      <div className='video-player'>

        <button onClick={handleClick}>{status}</button>
        {/* <p>Status : {status}</p> */}
        <video
          height={450}
          width={450}
          ref={ref}  
          onPlay={()=>setIsPlaying(true)}
          onPause={()=>setIsPlaying(false)}
        >
          <source
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
            type="video/mp4"
          />
        </video>
        {/* {console.log(JSON.stringify(ref))} */}
      </div>
    </>
  )

}

export default App