import { useState } from "react"

function App() {

  const [username, setUsername] = useState('')

  const SubmitHandler = (e)=>{
  console.log("submitedd")
  e.preventDefault()

  setUsername('')
  }


  return (
   <>
   <div>
    <form onSubmit={(e)=>{
      SubmitHandler(e)
    }}>
      <input  type="text" placeholder="Enter Name" 
      value={username} 
      onChange={(e)=>{
        setUsername(e.target.value)
        console.log(e.target.value)
      }} />
      <button>Submit</button>
    </form>
   </div>
   </>
  )
}

export default App
