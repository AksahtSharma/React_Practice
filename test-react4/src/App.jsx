import { useState } from "react"
import { toast, ToastContainer } from "react-toastify"
import Users from "./Components/Users"

function App() {


  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    password: '',
    confirmPass: '',
  })
  const [error, setError] = useState('')
  const [users, setUsers] = useState([])

  const handleChanges = (e)=>{
    const  {name,value} = e.target

    setFormData((prevData)=>({
      ...prevData,
      [name]:value

    }))
  }

  const submitHandler = (e)=>{
    console.log("submitedd")
    e.preventDefault()

    if(formData.password.length<5){
      setError('Password must be 8 characters')
      return;
    }
    if(formData.password !== formData.confirmPass){
      setError('Password or confirm password must be same')
      return;
    }

    setUsers((prevData)=>[
      ...prevData,{
        userName: formData.userName,
        userEmail: formData.userEmail,
        password: formData.password,
      }
    ])


    setError('')
    setFormData({
      userName: '',
      userEmail: '',
      password: '',
      confirmPass: '',
      })

    toast.success('Login Successfull ✅',{
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });

   
  }


  return (
   <>
   <div>
    <form onSubmit={(e)=>{
      submitHandler(e)
    }}>

      <input  type="text" placeholder="Enter Name" 
      required
      name="userName"
      value={formData.userName}
      onChange={handleChanges}/>

      <input  type="email" placeholder="Enter Email" 
      required
      name="userEmail"
      value={formData.userEmail}
      onChange={handleChanges}/>

      <input  type="password" placeholder="Enter Password" 
      required
      name="password"
      value={formData.password}
      onChange={handleChanges}/>

      <input  type="password" placeholder="Enter ConformPass"
      required 
      name="confirmPass"
      value={formData.confirmPass}
      onChange={handleChanges}/>

      {error && (
        <p>{error}</p>
      )}

      <button>Submit</button>
    <p>created New User by REACT</p>
    </form>

    <ToastContainer>
    </ToastContainer>

   </div>

   {users.map(function(elem , idx){

    return <Users key={idx} elem={elem} />
   })}

   </>
  )
}

export default App
