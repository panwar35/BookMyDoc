import React from 'react'
import { useState , useContext  } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import {AppContext} from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
function Login() {
  const {backendUrl , token , setToken} = useContext(AppContext);
  const navigate = useNavigate()


  const[state, setState] = useState("Sign Up");
  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");
  const[name , setName] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === 'Sign Up') {
        const {data} = await axios.post(backendUrl + '/api/user/register', {name, password, email})

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else{
          toast.error(data.message)
        }
        
      } else{
        const {data} = await axios.post(backendUrl + '/api/user/login', {password, email})

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else{
          toast.error(data.message)
        }
      
      }
    } catch (error) {
      toast.error(error.message)
    }
    
  }

  useEffect(()=>{
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex flex-col justify-center items-center gap-4'>
      <div className='flex flex-col justify-center items-start gap-4 p-8 min-w-[340px]  sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg margin-auto'>
      <p className='text-2xl font-semibold' >{state === "Sign Up" ? "Create Account" : "Login"}</p>
      <p>Please {state === "Sign Up" ? "Sign Up" : "log In"} to  book your appointment</p>
      {
        state === "Sign Up" && <div className='w-full'>
          <p>Full Name</p>
          <input className='border border-zinc-300 rounded  w-full p-2 mt-1' type='text' value={name} onChange={(e) => setName(e.target.value)} required/>
        </div>
      }
     
      <div className='w-full'>
        <p>Email</p>
        <input className='border border-zinc-300 rounded  w-full p-2 mt-1' type='text' value={email} onChange={(e) => setEmail(e.target.value)} required/>
      </div>
      <div className='w-full'>
        <p>Password</p>
        <input className='border border-zinc-300 rounded  w-full p-2 mt-1' type='text' value={password} onChange={(e) => setPassword(e.target.value)} required/>
      </div>

      <button type='submit' className='bg-primary text-white rounded-md w-full py-2 text-base '>{state === "Sign Up" ? "Create Account" : "Login"}</button>
      {
        state === "Sign Up" ? 
        <p className='text-center text-sm'>Already have an account? <span className='text-primary underline cursor-pointer' onClick={() => setState("Login")}>Login here</span></p> :
        <p className='text-center text-sm'>Don't have an account? <span className='text-primary underline cursor-pointer' onClick={() => setState("Sign Up")}>Sign Up</span></p>
      }
      </div>

    </form>
  )
}

export default Login
