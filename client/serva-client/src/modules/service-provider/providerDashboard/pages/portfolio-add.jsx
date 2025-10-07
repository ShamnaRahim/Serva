import { Button } from "react-bootstrap";
import { useState, } from "react";


export default function AddNewPortfolio(){

    const [image, setImage] = useState(null);
    const [title,setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [projectLink, setProjectLink] = useState(null);
    return(
        <section className="portfolio-section ">
            <div className="portfolio-heading">
                <h3>Portfolio</h3>
            </div>
            <div className="text-center">
                <p>Add your portfolio here</p>
            </div>
            
                <form className="portfolio-addform ">
                    <div className="row">
                        <label>Image</label>

                        <input type="file" 
                        className="form-control" 
                        ></input>

                        <label>Title</label>
                        <input type="text"
                        className="form-control"
                        placeholder="Enter the title of your project"
                        ></input>

                        <label>Description</label>
                        <input type="text"
                        className="form-control"
                        placeholder="Enter the project description here"
                        ></input>

                        <label>Porject Link</label>
                        <input type="url"
                        className="form-control"
                        placeholder="Add porject link if you have eg:https//projectname.com"
                        ></input>
                        
                        <Button type="submit" 
                        className="mt-3 btn-success">
                            Add
                        </Button>
                        
                    </div>
                </form>
            
        </section>
    )
}