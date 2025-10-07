
import '../../stylesheet/Admin/login.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin(){

 const navigate = useNavigate();

 const [formData, setFormData] = useState({
    email:'',
    password:''
 })

 const handleChange = (e) =>{
    setFormData({
        ...formData,
        [e.target.name]:e.target.value

    })
 }

 const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('sending data from:',formData)

    try{
        const response = await fetch('http://localhost:5000/api/admin-login',{
            method:'POST',
            headers:{
                'Content-Type': 'application/json' 
            },
            credentials:'include',
            body:JSON.stringify({
                email:formData.email,
                password:formData.password
            })
        });

        const data =await response.json();

        console.log(response.status)
        console.log('Response from server', data)

        if(!response.ok){
            alert(data?.error || 'login error')
            return;
        }
        console.log('Login success')
        navigate('/admin')

    }catch(err){
        console.log('login error',err);
        alert('something went wrong!')
    }
 }
    return(
       <section className='section-color h-screen flex justify-center items-center'>
        <div className=''>
            <form onSubmit={handleSubmit}>
                <div className='login-container'>
                    <h3 className='text-center pt-[60px]'>Login</h3>

                    <label>Email</label>
                    <input type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    className='form-control'
                    ></input>

                    <label>Password</label>
                    <input type='password'
                    name='password'
                    value={formData.password}
                    onChange={handleChange}
                    className='form-control'
                    ></input>

                    <button className='login-container' type='submit'>Login</button>
                </div>
            </form>
        </div>
       </section>
    )
}