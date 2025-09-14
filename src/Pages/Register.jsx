import React from 'react'
import { useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();
    const handle = (e)=>{
        e.preventDefault()

        console.log("Success");
         navigate('/login')
    }
    
  return (
    <div>
        
        <form onSubmit={handle}>
            <input type="text" />
            <input type="text" />
            <button type='Submit'>Submit</button>
        </form>
      
    </div>
  )
}

export default Register
