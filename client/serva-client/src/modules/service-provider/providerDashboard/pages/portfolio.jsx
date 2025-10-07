import '../../../../stylesheet/provider/Dashboard/portfolio.css'
import '../components/portfolio-card'
import PortfolioCard from '../components/portfolio-card';
import cleaning from '../../../../assets/cleaning.jpg'
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function PortfolioPage(){

    const navigate = useNavigate();
    const goToAddProfolio= () => {
        navigate('/add-new-portfolio')
    }
    const portfolioItems  = [
         {
      title: "Home Cleaning Project",
      description: "Completed a deep cleaning service for a 3BHK apartment.",
      image: cleaning,
      projectLink: "https://example.com/project1"
    },
    {
      title: "Plumbing Repair",
      description: "Fixed and replaced faulty pipes in a residential building.",
      image: cleaning,
      projectLink: "https://example.com/project2"
    },
    {
      title: "Plumbing Repair",
      description: "Fixed and replaced faulty pipes in a residential building.",
      image: cleaning,
      projectLink: "https://example.com/project2"
    },
    {
      title: "Plumbing Repair",
      description: "Fixed and replaced faulty pipes in a residential building.",
      image: cleaning,
      projectLink: "https://example.com/project2"
    },
    {
      title: "Plumbing Repair",
      description: "Fixed and replaced faulty pipes in a residential building.",
      image: cleaning,
      projectLink: "https://example.com/project2"
    },
    {
      title: "Plumbing Repair",
      description: "Fixed and replaced faulty pipes in a residential building.",
      image: cleaning,
      projectLink: "https://example.com/project2"
    }
    ];

    return(
        <section className='portfolio-section'>
            <div className=''>
                <h2 className='portfolio-heading'>Portfolio</h2>
            </div>
            <div>
                <p className='text-center mt-4'>You can add your portfolio here</p>
            </div>
            <div className='text-center'>
                <Button className='btn-success' onClick={goToAddProfolio}>Add new</Button>
            </div>
            <div className='mt-4 text-center'>
                <p>Your Recently added projects</p>
                <div>
                    <div className='row'>
                        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }} className=''>
                            {portfolioItems.length > 0 ? (
                                 portfolioItems.map((item , index) => {
                                return <PortfolioCard key={index} {...item}/>
                            })
                            ):(
                                <div className='portfolio-empty '>
                                    <p>No portfolio items yet...Add yor first project</p>
                                </div>
                            )
                           }
                        </div>
                    </div>
                        
                    
                </div>
            </div>
        </section>
        
    )
}
export default PortfolioPage;

