import React, { useState } from 'react'

const App = () => {

  const [color , setColor] = useState('yellow')
  return (
    <div
    className='w-full h-screen duration-200'
    style={{backgroundColor: color}}
    >
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-1 px-2'>

        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-4 rounded-3xl'>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-white'
          style={{backgroundColor:"red"}}
          onClick={() => setColor("red")}
          >Red
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-white'
          style={{backgroundColor:"green"}}
          onClick={() => setColor("green")}
          >Green
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-white'
          style={{backgroundColor:"blue"}}
          onClick={() => setColor("blue")}
          >Blue
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-black'
          style={{backgroundColor:"pink"}}
          onClick={() => setColor("pink")}
          >Pink
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-white'
          style={{backgroundColor:"brown"}}
          onClick={() => setColor("brown")}
          >Brown
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-black'
          style={{backgroundColor:"grey"}}
          onClick={() => setColor("grey")}
          >Grey
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-white'
          style={{backgroundColor:"olive"}}
          onClick={() => setColor("olive")}
          >Olive
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-black'
          style={{backgroundColor:"orange"}}
          onClick={() => setColor("orange")}
          >Orange
          </button>
          <button 
          className='outline-none px-4 py-1 rounded-full shadow-2xl text-white'
          style={{backgroundColor:"purple"}}
          onClick={() => setColor("purple")}
          >Purple
          </button>
        </div>
      </div>
    </div>
  )
}

export default App