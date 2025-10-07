import React from "react";
import {Link} from 'react-router-dom'
import card, { Card } from 'react-bootstrap'
import UserImage from '../../assets/usericon.jpg'
import {Image, Button} from  'react-bootstrap'
import { useNavigate } from "react-router-dom";


function SelectUser(){
    const navigate = useNavigate();
    const handleButtonClick = (role) =>{
        if(role == 'service-provider'){
            navigate('/signup',{state:{role:'service-provider'}})
        } else if(role == 'customer'){
            navigate('/signup',{state:{role:'customer'}})
        }
    }
    return(
        <section className="section-color">
        <div className="container-fluid">
            <div className="row">
                <div className="">
                    <h2 className="text-center mt-5">Select User</h2>
                    <Card className="mt-4 mx-auto mb-4" style={{width:'30rem',height:'30rem',}}>
                        <Card.Body className="text-center">
                            <Card.Title className="">select user</Card.Title>
                            <Card.Text>Am a service provider</Card.Text>
                            <div className="text-center">
                                <Button
                                variant="light"
                                onClick={() => handleButtonClick("service-provider")}
                                style={{
                                    borderRadius: '50%',
                                    padding: 0,
                                    backgroundColor: '#cff2f8',
                                    width: '120px',
                                    height: '120px',
                                    border: 'none'
                                }}
                                >
                                    <Image
                                        src={UserImage}
                                        roundedCircle
                                        style={{
                                        height:'110px',
                                        width:'110px',
                                        objectFit:'cover'
                                        }}        
                                        alt="user"
                                     />
                                </Button>
                            
                            
                            </div>

                            <Card.Text className="mt-4">Am Looking for Service</Card.Text>

                            <div className="text-center">
                            <Button
                                variant="light"
                                onClick={()=> handleButtonClick('customer')}
                                style={{
                                    borderRadius:'50%',
                                    padding:0,
                                    backgroundColor:'#cff2f8',
                                    width:'120px',
                                    height:'120px',
                                    border:'none',
                                    
                                }}
                                >
                            <Image
                            src={UserImage}
                            roundedCircle
                            style={{
                                height:'110px',
                            width:'110px',
                            objectFit:'cover'
                            }}
                            
                            alt="user"
                            />
                                    
                        </Button>
                            
                            </div>
                        <div>
                           <Link className="mt-4" to='/login'>Login</Link>
                        </div>
                        </Card.Body>
                        
                    </Card>
                </div>
                
            </div>
        </div>
        </section>
    )
}

export default SelectUser;