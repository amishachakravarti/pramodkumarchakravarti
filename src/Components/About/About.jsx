import React from 'react'
import './About.css'
import dad from '../../assets/dad.jpg' 


const About = () => {
  return (
    <div  id='about'className='about'>
<div className="about-title">
    <h1>About me</h1>
</div>
<div className="about-sections">
    <div className="about-left">
        <img src={dad} alt=""height="500px" width="500px"/>
    </div>
    <div className="about-right">
<div className="about-para">
    <p>I am an Advocate with 19 years of dedicated practice at the Patna High Court. My career is built on successfully resolving over 850 complex cases.</p>

<p>I specialize in civil, criminal, and constitutional law, providing every client with strategic, honest, and effective legal representation to achieve the best possible outcome.</p>
</div>
<div className="about-skills">
    <div className="about-skill">
        <p>Case Consultation</p><hr style={{width:"50%"}}></hr>
    </div>
    <div className="about-skill">
        <p>Dispute Resolution</p><hr style={{width:"50%"}}></hr>
    </div>
    <div className="about-skill">
        <p>Writ Petitions</p><hr style={{width:"50%"}}></hr>
    </div>
    <div className="about-skill">
        <p>Bail Applications</p><hr style={{width:"50%"}}></hr>
    </div>
</div>
    </div>
    </div>
    <div className="about-achievements">
        <div className="about-achievement">
            <h1>19+</h1>
            <p>YEARS OF EXPERIENCE</p>
            
        </div>
        <hr/>
        <div className="about-achievement">
            <h1>800+</h1>
             <p>CASES RESOLVED</p>
        </div>
        
            <hr/>
            <div className="about-achievement">
            <h1>1000+</h1>
            <p>LEGAL DOCUMENTS DRAFTED</p>
        </div>
         
        <hr/>
       
    </div>
</div>
    
  )
}

export default About