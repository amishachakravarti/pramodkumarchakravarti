
import React, { useState } from 'react'
import './Services.css'
import Services_Data from '../../assets/services_data'
import arrow_icon from '../../assets/arrow_icon.png'

const Services = () => {
  const [showAll, setShowAll] = useState(false);
  
  // Show only first 3 services initially
  const displayedServices = showAll ? Services_Data : Services_Data.slice(0, 3);

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <div id='services' className='services'>
       <div className="services-title">
        <h1>My Services</h1>
        </div>
        <p className='service-para'>Comprehensive legal solutions for your needs</p>
       
       <div className="services-container">
        {displayedServices.map((service, index)=>{
          return (
            <div key={index} className="services-format">
              <div className="service-header">
                <h3>{service.s_no}</h3>
                <h2>{service.s_name}</h2>
              </div>
              <div className="service-content">
                <p>{service.s_desc}</p>
              </div>
              <div className="services-readmore" onClick={scrollToContact}>
                <p>Get Consultation</p>
                <img src={arrow_icon} alt="" height="20px" width="20px"/>
              </div>
            </div>
          )
        })}
       </div>
       
       {/* Show More Button - Only show if there are more than 3 services */}
       {Services_Data.length > 3 && (
         <div className="services-showmore">
           <button onClick={() => setShowAll(!showAll)}>
             {showAll ? 'Show Less' : 'Show More'}
             <img 
               src={arrow_icon} 
               alt="" 
               height="30px"
               style={{ 
                 transform: showAll ? 'rotate(180deg)' : 'none',
                 transition: 'transform 0.3s ease'
               }}
             />
           </button>
         </div>
       )}
    </div>
  )
}

export default Services