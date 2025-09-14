import React from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
        const handleClick = (e)=>{
        
            navigate('/ ')
    }
  return (
    <div>
        <h1>This Is login Page..</h1>
        <form onSubmit={handleClick}>
            <input type="text" />
            <button>Sub</button>
        </form>
    </div>
  )
}

export default Login
