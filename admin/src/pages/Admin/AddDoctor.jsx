import React from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'

const AddDoctor = () => {

  const[docImg, setDocImg] = useState(false)
  const[name,setName] = useState('')
  const[email,setEmail] = useState('')
  const[password,setPassword] = useState('')
  const[experience,setExperience] = useState('1 Year')
  const[fees,setFees] = useState('')
  const[about, setAbout] = useState('')
  const[speciality,setSpeciality] = useState('General Physician')
  const[degree,setDegree] = useState('')
  const[address1,setAddress1] = useState('')
  const[address2,setAddress2] = useState('')

  const {backendUrl, aToken} = useContext(AdminContext)



  const onSubmitHandler = async (event) => {
    event.preventDefault() // prevent page reload

    try {
      if(!docImg){
        return toast.error('image Not Selected')
      }

      const formData = new FormData()
      formData.append('image', docImg)
      formData.append('name', name)
      formData.append('email', email)
      formData.append('password', password)
      formData.append('experience', experience)
      formData.append('fees', Number(fees))
      formData.append('about', about)
      formData.append('speciality', speciality)
      formData.append('degree', degree)
      formData.append('address1', JSON.stringify({line1:address1, line2: address2 }) )

      //console log form data
      formData.forEach((value, key) => {
        console.log(`${key}, ${value}`);
      })
      const {data} = await axios.post(backendUrl + '/api/admin/add-doctor', formData, {headers:{ aToken }})
      if(data.success){ 
        toast.success(data.message)
        setDocImg(false)
        setName('')
        setEmail('')
        setPassword('')
        setFees('')
        setAbout('')
        setDegree('')
        setAddress1('')
        setAddress2('')
      }else{
        toast.error(data.message)
      }

    }catch (error) {
      toast.error(error.message)
      console.log(error);
    }

  }

  return (
    <form onSubmit={onSubmitHandler} className='m-5 w-full'>

      <p className='mb-3 text-lg font-medium'>Add Doctor</p>
      <div className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll '>
        <div className='flex items-center gap-5 mb-5'>
          <label htmlFor="doc-img">
            <img className='w-16 bg-gray-200 rounded-full cursor-pointer' src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="Doctor" />
          
          </label>
          <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id='doc-img' hidden />
          <p>Upload doctor <br/> picture</p>
        </div>

        <div className='flex flex-col gap-10 lg:flex-row items-start text-gray-600'>
          <div className='flex flex-col gap-5  w-full  lg:flex-1'>

            <div className='flex-1 flex flex-col gap-2'>
              <p>Doctor Name</p>
              <input onChange={(e) => setName(e.target.value)} value={name} className='border rounded px-4 py-2' type="text" placeholder='Enter name' required/>
            </div>

             <div className='flex-1 flex flex-col gap-2'>
              <p>Doctor Email</p>
              <input onChange={(e) => setEmail(e.target.value)} value={email} className='border rounded px-4 py-2' type="email" placeholder='Enter email' required/>
            </div>

             <div className='flex-1 flex flex-col gap-2'>
              <p>Doctor Password</p>
              <input onChange={(e) => setPassword(e.target.value)} value={password} className='border rounded px-4 py-2' type="password" placeholder='Enter password' required/>
            </div>

             <div className='flex-1 flex flex-col gap-2'>
              <p>Experience</p>
              <select onChange={(e) => setExperience(e.target.value)} value={experience} className='border rounded px-4 py-2' name='' id=''>
                <option value="1 Year">1 Year</option>
                <option value="2 Year">2 Year</option>
                <option value="3 Year">3 Year</option>
                <option value="4 Year">4 Year</option>
                <option value="5 Year">5 Year</option>
                <option value="6 Year">6 Year</option>
                <option value="7 Year">7 Year</option>
                <option value="8 Year">8 Year</option>
                <option value="9 Year">9 Year</option>
                <option value="10+ Year">10+ Year</option>
              </select>
            </div>

            <div className='flex-1 flex flex-col gap-2'>
              <p>Fees</p>
              <input onChange={(e) => setFees(e.target.value)} value={fees} className='border rounded px-4 py-2' type="number" placeholder='Enter fees' required/>
            </div>

          </div>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>

            <div className='flex-1 flex flex-col gap-2 mb-5'>
              <p>Speciality</p>
              <select onChange={(e) => setSpeciality(e.target.value)} value={speciality} name='' id=''>
                <option value="General Physician">General Physician</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Pediatrician">Pediatrician</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>

             <div className='flex-1 flex flex-col gap-2'>
              <p>Education</p>
              <input onChange={(e) => setDegree(e.target.value)} value={degree} className='border rounded px-4 py-2' type="text" placeholder='Enter education' required/>
            </div>

             <div className='flex-1 flex flex-col gap-2'>
              <p>Address</p>
              <input onChange={(e) => setAddress1(e.target.value)} value={address1} className='border rounded px-4 py-2' type="text" placeholder='Enter address' required/>
              <input onChange={(e) => setAddress2(e.target.value)} value={address2} className='border rounded px-4 py-2' type="text" placeholder='Enter address line 2' />
            </div>

          </div>
        </div>

        <div>
          <p className='mt-4 mb-2'>About Doctor</p>
          <textarea onChange = {(e) => setAbout(e.target.value)} value={about} className='border rounded px-4 py-2 w-full' placeholder='Write about doctor' rows={5} required/>
        </div>

        <button type='submit' className='mt-4 bg-[#007A46] text-white rounded-full px-10 py-3'>Add Doctor</button>

      </div>

    </form>
  )
}

export default AddDoctor