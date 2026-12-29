import { useState } from "react";
import './App.css'
import { Card } from "./Component/Card";

function App(){
  const [count , setCount] = useState(0)
  let myobj = {
    username:"Aman",
    age:25

  }

  return(
    <>
      <h1 className="bg-green-400 text-black 
      p-4 rounded-xl mb-5 " >Tailwind test</h1>

       <Card username="Musician" btnText="click me"/>
       <Card username="Forest" btnText="Visit me"/>
      
    </>
  )
}

export default App