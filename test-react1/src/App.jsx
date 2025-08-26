import React, { useState } from 'react'

function App() {

  const [user, setuser] = useState("Aksaht")

  const newUser = ()=>{
    setuser("Visahl")
  }
  
  return (
    <>
      <div>
        <h1>My Name is {user}</h1>
        <button onClick={newUser}>Change User</button>
      </div>
      
    </>
  )
}

export default App
