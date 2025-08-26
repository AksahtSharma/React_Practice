import { useState } from 'react'


function App() {

  const [value , setvalue] =useState(0)

  return (
  <div>
    <h1>value of A is  {value} </h1>
    <button onClick={()=>{
      setvalue(value+10)
    }}>Incress</button>
    <button onClick={()=>{
      setvalue(value-10)
    }}>Dicress</button>
  </div>
  )
}

export default App
