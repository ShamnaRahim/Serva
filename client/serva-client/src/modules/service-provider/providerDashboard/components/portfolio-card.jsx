

export default function PortfolioCard({title,description,image,projectLink}){
    return(
        <section className="">
            <div className="portfolio-card col-md-3 ms-2">
            
            <div className="">
                <img src={image} alt="title" className="portfolio-image"></img>
            <div>
            <h3>{title}</h3>
            <p>{description}</p>
            {projectLink &&
            <a href={projectLink} target="_blank" rel = 'noopener noreferrer'>
                view project
                </a>
            }
            </div>
            </div>
        </div>
        </section>
        
    )
}