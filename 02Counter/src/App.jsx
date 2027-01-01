import {useState}from 'react'
import './App.css'

function App() {
  
  /*
In React, useState() is a built-in Hook used to store and update data (state) inside a functional component.
Whenever the state changes, React automatically re-renders the component to display the updated value.
 */

let [counter , setCounter] = useState(15)


  // let counter = 15

  const addValue = ()=>{
    // console.log("clicked" , counter);
    // counter = counter + 1

    // setCounter accept a call back function
    // setCounter(() => {})

    // pervCounter is basicallya last updated value of counter 
    setCounter(pervCounter => pervCounter + 1)
    setCounter(pervCounter => pervCounter + 1)
    setCounter(pervCounter => pervCounter + 1)
    setCounter(pervCounter => pervCounter + 1)
  }

  const removeValue = () => {
    setCounter(counter - 1)
  }
  return (
    <>
    <h1>Basic Counter project</h1>
    <h2>Counter value : {counter}</h2>

    <button
    onClick={addValue}
    >Add value {counter}</button>
    <br /> <br />
    <button
    onClick={removeValue}
    >Remove value {counter}</button>
    <p>Footer:{counter}</p>
    </>
  )
}

export default App
