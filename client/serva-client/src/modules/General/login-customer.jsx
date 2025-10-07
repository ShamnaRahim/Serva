
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

function LoginCustomer(){
    const navigate = useNavigate();
    const location = useLocation();
    const roleFromButton = location.state?.role || ''

    const [formData, setFormData]=useState({
        email : '',
        password : '',
        role:roleFromButton
    });
    useEffect(()=>{
      console.log('role fetch from select user page',roleFromButton)
    },[roleFromButton]);


    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit =async (e) => {
        e.preventDefault();
        const payload ={
          ...formData
        };
        console.log('sending data:',formData)
        try{
            const response = await fetch("http://localhost:5000/api/login",{
              method:'POST',
              headers:{
                'Content-Type':'application/json'
              },
              credentials:"include", // 🔥 This is important for sending/receiving cookies
              body:JSON.stringify(payload),
            }); 
           
            const data =await response.json();

             console.log(response.status)
            console.log('Response from server:',data);

            if(!response.ok){
              alert(data?.error || 'login error' ); 
              return;
            } 
              console.log('Login Success:', data)
              console.log('returned role',data.role)

               if(data?.role === 'customer'){
               
              navigate('/dashboard-customer')
              
            } else if(data?.role === 'service-provider'){
                 console.log('Inside service-provider block');
                console.log('profilestatus:----->',data?.profile_status)

              if(data?.profile_status){
          
                navigate('/dashboard-provider')
              }
              else{
                navigate('/provider-profile')
              }
            }
            
           
        }catch(err){
          console.error('Login error', err)
          alert('something went wrong');
          
        }
       
    }

    
    return(
         <div className="container mt-5 col-md-6">
      <h2 className="mb-4 text-center mt-5">Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            autoComplete="off"
            value={formData.email}
            onChange={handleChange}
            required
            
            onInvalid={(e) => e.target.setCustomValidity('Enter a valid Email address!')}
            onInput={(e) => e.target.setCustomValidity('')}
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={formData.password}
            /*autoComplete="new-password"*/
            onChange={handleChange}
            required
            minLength={6}
            //onInvalid: Triggered when the input is invalid on form submission. It sets your custom message.
            onInvalid={(e) => e.target.setCustomValidity('a 6 charectr password requied!')}
            //onInput: Resets the message when the user starts typing again — otherwise, the old message keeps showing.
            onInput={(e) => e.target.setCustomValidity('')}
            
          />
        </div>
        <div className='text-center mt-4'>
         <button type="submit" className="btn btn-primary ">
          login
        </button>
        {/*<Link to="/dashboard" className='btn btn-success'>Login</Link>*/}
        </div>
      </form>
    </div>
  );
}

export default LoginCustomer;