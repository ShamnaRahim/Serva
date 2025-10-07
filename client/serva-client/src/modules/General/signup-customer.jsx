import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {Link} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import 'react-phone-input-2/lib/bootstrap.css';
import PhoneInput from 'react-phone-input-2';
import { Card } from 'react-bootstrap';


function SignupCustomer(){
    const navigate = useNavigate();

    const location = useLocation();
    const role = location.state?.role || '' ;

    const [formData, setFormData] = useState({
        firstname : '',
        lastname:'',
        role,
        dob:'',
        address:'',
        phone:'',
        email:'',
        password:'',
      });
      const [dob, setDob] = useState(null);

      const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
        })
      }

      const handleSubmit = async (e) =>{
        e.preventDefault();
        // Format DOB (optional but useful)
        const formattedDob = dob?.toISOString().split('T')[0];
        const payload = {
          //...formdata:"Take all the key-value pairs from formData, and then add or overwrite the dob key with formattedDob."
          ...formData,
          dob:formattedDob
        };
         try{
          const response = await fetch('http://localhost:5000/api/signup',{
            method:'POST',
            headers:{
              'content-type':'application/json'
            },body:JSON.stringify(payload)
          });

          const result = await response.json();  // 👈 Parse the response JSON

          if(response.ok){
            console.log('signup successfull',result)

            localStorage.setItem("name",result.name)

            if(role === 'customer'){
                navigate('/login');
                alert('signup successfull.please login to your account')
            }else{
              navigate('/login', {state:{role}});
              alert('successfully signed in \n please Login first')
            }
            
          }else{
            console.error('signup failed',result.message)
            alert(result.error || result.message || 'signup failed')
          }
         }catch(err){
          console.error('network error',err)
          alert('something went wrong,try again later');
         }
        
      };

      return(
       <section className='section-color'>
        <div className='container-fluid '>
          <div className='row'>
            <Card className='mx-auto mt-4 mb-4'
            style={{
              height:'34rem',
               width:'30rem'
               }}>
               <h2 className='mt-2 text-center'>Signup</h2>
               <Card.Body>
                <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className='col'>
                      <label htmlFor="" style={{textAlign:'left',display:'block'}} className='ms-2'>First Name</label>
                        <input
                        name='firstname'
                        type="text" 
                        className="form-control"
                        onChange={handleChange}
                        id="" 
                        value={formData.firstname}
                        aria-describedby=""
                        placeholder="Enter your first name" 
                        required
                        onInvalid={(e)=> e.target.setCustomValidity('enter your first name!')}
                        onInput={(e)=>e.target.setCustomValidity('')}

                          />
                     </div>
                     <div className='col'>
                      <div className="form-group">
                        <label htmlFor=""style={{textAlign:'left',display:'block'}} className='ms-2'>Last Name</label>
                        <input
                        name='lastname'
                        type="text" 
                        class="form-control" 
                        onChange={handleChange}
                        id="" 
                        value={formData.lastname}
                        aria-describedby="" 
                        placeholder="Enter your first name" 
                        required
                        onInvalid={(e) => e.target.setCustomValidity('Enter your last name')}
                        onInput={ (e) => e.target.setCustomValidity( '')}
                        />
                      
                      </div>
                        
                    </div>
                     </div>
                      <div className="form-group mt-1">
                          <label htmlFor="" style={{textAlign:'left',display:'block'}} className='ms-2'>Address</label>
                          <input type="text" 
                          className="form-control" 
                          value={formData.address}
                          onChange={handleChange}
                          id="" 
                          name="address"
                          aria-describedby="" 
                          placeholder="Enter your current address" 
                          required
                          onInvalid={ (e) => e.target.setCustomValidity ( 'Enter your current address!')}
                          onInput={ (e) => e.target.setCustomValidity ( '')}             
                          />


                      <div className='form-group' >
                          <label htmlFor='' style={{display:'block', textAlign:'left'}} className='mt-2'>Date of Birth</label>
                          <div style={{display:'inline-block'}}>
                              <DatePicker 
                          selected={dob}  // ✅ This shows the selected date
                        onChange={(date) => {
                                    setDob(date); // ✅ This updates the selected date
                                    setFormData({ ...formData, dob: date });
                                  }}
                          maxDate={new Date()} //disable future dates
                          showYearDropdown
                          scrollableYearDropdown
                          yearDropdownItemNumber={100}
                          dateFormat="yyyy-MM-dd"
                          placeholderText='select your date of birth'
                          id='dob'
                          name='dob'
                          required
                          >
                          </DatePicker>
                          </div>
                        </div>
                        <div className="form-group mt-2">
                            <label htmlFor="">Phone Number</label>
                            
                              <PhoneInput
                                country={'in'} // default to India, change as needed
                                value={formData.phone}
                                onChange={(phone) => setFormData({ ...formData, phone })}
                                inputClass="form-control"
                                inputStyle={{ width: '100%', height:'1rem' }}
                                required
                              />
                            </div>   
                            <div className='row'>
                              <div className='col'>
                                <div className='form-group mt-2'>
                                <label htmlFor=''>Email</label>
                                <input type="email" 
                                class="form-control" 
                                id="" 
                                name='email'
                                value={formData.email}
                                aria-describedby="" 
                                onChange={handleChange}
                                placeholder="Enter your first name" 
                                required
                              onInvalid={ (e) => e.target.setCustomValidity ('Enter your email address')}
                              onInput={ (e) => e.target.setCustomValidity ('')}
                                ></input>
                               {/*<small id="emailHelp" class="form-text text-muted">We'll never share your email with anyone else.</small>*/} 
                                
                            </div> 
                          </div>
                              <div className='col'>
                                  <div className="form-group mt-2">
                                  <label htmlFor="">Password</label>
                                  <input 
                                  type="password" 
                                  class="form-control" 
                                  id="exampleInputPassword1" 
                                  placeholder="Password" 
                                  name='password'
                                  value={formData.password}
                                  onChange={handleChange}
                                  required
                                  onInvalid={ (e) => e.target.setCustomValidity('please enter a password!')}
                                  onInput={ (e) => e.target.setCustomValidity ('')}
                                  />
                              </div>
                              </div>
                            </div>

                              <div className='mt-1 ms-[8rem] text-xs'>
                                <Link>Verify Email</Link>
                              </div>
                          
                               <div className='mt-5 text-center'>
                                    <button type="submit" className="btn btn-primary">Submit</button>
                                    <Link to='/login' state={{role}}>already have an account?</Link>
                                </div>
                            </div>
                       </form>  
               </Card.Body>
               </Card>
          </div>
        </div>
       </section>

        
      )
}
export default SignupCustomer;
