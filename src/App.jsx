import React from 'react'
import Container from './Assets/Container.avif'
import Bg from './Components/Bg'
function App() {

  const backgroundStyle={
    backgroundImage: `url(${Container})`,
    backgroundSize: 'cover',
    backgroundRepeat: "no-repeat",
    height:'100vh',
    width:'100vw'
  }

  return (
  <>
  <div className='flex items-center justify-center ' style={backgroundStyle} >
   <Bg/>
  </div>
  </>
  )
}

export default App

