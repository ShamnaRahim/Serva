import React, { useState } from "react";
import { Button, Card, Dropdown } from "react-bootstrap";
import '../../../stylesheet/provider/profile/set-profile.css'
import {ProvidingServices,ServiceDropdown,SelectPaymentType} from'../../service-provider/profile/service-category-dropdown'
import {Link,useNavigate} from 'react-router-dom'
import { useLocation } from "react-router-dom";

function ProviderProfile(){
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedService, setSelectedService] = useState([null]);// array to hold multiple services
    const [selectedPaymentType,setSelectedPaymentType] = useState([null]);

    const [formData, setFormData] = useState({
        proifleImage:'',
        profileName:'',
        bio:'',
        serviceCategory:'',
        servicesProviding:'',
        paymentType:'',
        ratePerHour:'',
        flatRate:'',
        contactEmail:'',
        contactPhone:'',
        location:''
    });

    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();

        const payload = {
            
            profile:{
                
                profileName:formData.profileName,
                bio:formData.bio,
                contactEmail:formData.contactEmail,
                contactPhone:formData.contactPhone,
                services:[{
                    serviceCategory:selectedCategory?.value || '',
                    serviceName:selectedService.map(service => service.value),

                    pricingType:selectedPaymentType?.value || '',

                    ratePerHour:selectedPaymentType?.value === 'hourly'
                    ?parseFloat(formData.ratePerHour)
                    :undefined,

                    flatPrice:selectedPaymentType?.value === 'flat'
                    ?parseFloat(formData.flatRate)
                    :undefined

                    
                }]
            }
        };

        try{
            const response =await fetch('http://localhost:5000/api/set-profile',{
                method:'PUT',
                headers:{
                    'content-type':'application/json'
                },
                credentials:"include", //this should pass to work authentication.
                body:JSON.stringify(payload)
            });

            const result = await response.json();

            if(response.ok){
                console.log('profile updated successfully',result)
                navigate('/dashboard-provider')
                alert('succesfully updated profile.')
            }else{
                console.error('-------updation FAILED----',result.message)
                alert('updation failed')
            }
        }catch(err){
           // console.error('error',err),
            alert('something went wrong')
        }
        
        
    }

    return(
       <section>
        <div className="container-fluid">
            <div className="row">
                <section className="mt-5">
                    <Card className="mx-auto mt-4 " style={{width:'35rem', height:'75rem'}}>
                        <h1 className="mt-5 text-center">Set profile</h1>
                        <Card.Body>
                            <form onSubmit={handleSubmit}>
                            <div className="row">
                            <div className="col">
                            <label className="ms-2 setProfileLabel" style={{textAlign:'left',display:'block'}}>Your name</label>
                            <input 
                            type='text'
                            value={formData.profileName}
                            name="profileName" 
                            placeholder="your fullname/Buisness name" 
                            className="form-control mt-1"
                           // value={}
                            required
                            onChange={handleChange}
                            style={{width:'30rem'}}
                            onInvalid={(e)=> e.target.setCustomValidity('Enter your name/buisness name')}
                            onInput={(e)=> e.target.setCustomValidity('')}
                            />
                            </div> 

                            <div className="col mt-4">
                            <label className="ms-2 setProfileLabel" style={{textAlign:'left',display:'block'}}>Bio</label>
                            <textarea 
                            type='text'
                            name="bio" 
                            value={formData.bio}
                            rows={3}
                            placeholder="add bio here" 
                            className="form-control mt-1"
                           // value={}
                            onChange={handleChange}
                            style={{width:'30rem'}}
                            onInvalid={(e)=> e.target.setCustomValidity('Enter your name/buisness name')}
                            onInput={(e)=> e.target.setCustomValidity('')}
                            />
                            </div> 

                            <div className="col mt-4">
                            <label className="ms-2 setProfileLabel" style={{textAlign:'left',display:'block'}}>upload your profile image here</label>
                            <input 
                            type='file'
                            name="providerImage" 
                            className="form-control mt-1"
                           // value={}
                            onChange={handleChange}
                            style={{width:'30rem'}}
                            //onInvalid={(e)=> e.target.setCustomValidity('Enter your name/buisness name')}
                            //onInput={(e)=> e.target.setCustomValidity('')}
                            />
                            </div>
                            <hr className="mt-4"></hr>
                            <div className=" mt-2">
                                <h4>Service details</h4>
                            </div>
                            
                            <div className="mt-3 col">
                                <label className="setProfileLabel">Select service categorey</label>
                                <ServiceDropdown
                                selectedCategory={selectedCategory}
                                setSelectedCategory={setSelectedCategory}
                                placeholder="select a category"
                                >
                                </ServiceDropdown>
                            </div>

                            <div className="mt-3">
                                <label className="setProfileLabel">
                                    select services you can provide
                                </label>
                                <ProvidingServices
                                selectedCategory={selectedCategory}
                                setSelectedService={setSelectedService}
                                selectedService={selectedService}
                                placeholder='select a service'
                                >
                                </ProvidingServices>
                            </div>

                            <div className="mt-4">
                                <h5>Payment details</h5>
                            </div>
                            <div className="mt-3">
                                <label className="setProfileLabel">
                                    select your payment type perhour/flat
                                </label>
                            </div>
                            
                            <div className="">
                                <SelectPaymentType
                                selectedPaymentType={selectedPaymentType}
                                setSelctedType={setSelectedPaymentType}
                                placeholder='select payment type'
                                >
                                </SelectPaymentType>
                            </div>
                            
                            <div className="mt-4 col">
                                <label className="setProfileLabel">
                                    add your rate per hour
                                </label>
                                <div>
                                    <div>
                                        <input 
                                        name="ratePerHour"
                                        type='text'
                                        onChange={handleChange}
                                        value={formData.ratePerHour}
                                        placeholder='add your per hour rate'
                                       // className="form-control"
                                        disabled={selectedPaymentType?.value !== 'hourly'}
                                        ></input>
                                    </div>
                                </div>
                            </div>
                             <div className="mt-4 col-md-6">
                                <label className="setProfileLabel">
                                    add your flat rate
                                </label>
                                <div>
                                    <div>
                                        <input 
                                        name="flatRate"
                                        type='text'
                                        onChange={handleChange}
                                        value={formData.flatRate}
                                        placeholder='add your flat rate'
                                       // className="form-control"
                                        disabled={selectedPaymentType?.value !== 'flat'}
                                        ></input>
                                    </div>
                                </div>
                            </div>
                            <hr className="mt-4"></hr>
                            <div className="mt-2">
                                <h4>Contact Details</h4>
                            </div>
                            <div className="col-md-3 mt-2">
                                <label className="setProfileLabel"> Email</label>
                            </div>
                            <div className="col-md-7 mt-2">
                                <input 
                                name="contactEmail"
                                onChange={handleChange}
                                value={formData.contactEmail}
                                className="form-control"
                                placeholder="enter the email "
                                type="email"
                                ></input>
                            </div>
                            <div className="col-md-2 mt-2">
                                <Link to=''>verify</Link>
                            </div>

                            <div className="col-md-3 mt-2">
                                    <label className="setProfileLabel">phone </label>
                                </div>
                                <div className="col-md-7 mt-2 ">
                                     <input
                                     name="contactPhone"
                                     onChange={handleChange}
                                     value={formData.contactPhone}
                                    type="phone"
                                    className="form-control"
                                    placeholder="enter the phone number"
                                    ></input>
                                </div>
                                <div className="col-md-2 mt-2">
                                    <Link to=''>verify</Link>
                                </div>

                                <div className="mt-2 col-md-3">
                                    <label className="setProfileLabel">Locatoin</label>
                                </div>
                                <div className="col-md-9 mt-2">
                                    <textarea
                                    className="form-control"
                                    placeholder="enter yor address details"
                                    ></textarea>
                                </div>

                                <div className="text-center mt-4">
                                    <Button type="submit">Submit</Button>
                                </div>
                                
                        </div>
                        </form>
                        </Card.Body> 
                
                    </Card>
                </section>
                </div>
                </div>
            </section>
                )
            }
export default ProviderProfile;


/*<Button variant="dark"
                                   className="align-item-center ms-5 mt-3"
                                    onClick={()=>{}}
                                    style={{
                                        borderRadius:'50%',
                                        backgroundColor:'rgba(206, 171, 30, 1)',
                                        width:'120px',
                                        height:'120px',
                                        border:'none'
                                    }}
                                >
                                </Button>*/