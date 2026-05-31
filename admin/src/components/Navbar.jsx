import React from 'react'
import {assets} from '../assets/assets'
import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const {aToken, setAToken} = useContext(AdminContext)

    const navigate = useNavigate()

    const logout = () => {
        navigate('/')
        aToken && setAToken('')
        aToken && localStorage.removeItem('aToken')

    }
  return (

    <div className='flex justify-between items-center px-4 bg-white py-3 border-b shadow-md'>
        <div className='flex items-center gap-3 text-xs'>
            <img  src={assets.admin_logo} alt="logo" className='w-36 sm:w-40 cursor-pointer' />
            <p className='border px-2.5 py-0.5 rounded-full border-grey-500 text-grey-600'>{aToken ? 'Admin' : 'Doctor'}</p>

        </div>
        <button className='bg-[#0076A3] text-white text-sm px-10 py-2 rounded-full cursor-pointer' onClick={logout}>Logout</button>
    </div>
  )
}

export default Navbar