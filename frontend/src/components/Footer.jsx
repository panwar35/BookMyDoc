import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="bg-white mt-16 text-sm ">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-14 py-10 items-start">
        {/* -------left section-------- */}
        <div>
          <img className="mb-5  w-40" src={assets.logo} alt="Logo" />
          <p className="text-gray-600 leading-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>
        {/* -------center section-------- */}
        <div>
          <p className="text-xl font-medium mb-5 pt-2">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        {/* -------right section-------- */}
        <div>
          <p className="text-xl font-medium mb-5 pt-2">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+1-212-456-7890</li>
            <li>greatstackdev@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <p className="py-5 text-center text-sm text-gray-500">
          Copyright © 2024 GreatStack - All Right Reserved
        </p>
      </div>
    </footer>
  )
}

export default Footer