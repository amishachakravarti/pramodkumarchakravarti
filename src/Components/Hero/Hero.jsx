import React from 'react'
import './Hero.css'
import high from '../../assets/high.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  return (
    <div id='home' className='hero'>
    <img src={high} alt=""height="700px" width="100%" />
    <h1>Pramod Kr. Chakravarti, Advocate practicing at the Patna High Court.</h1>
   <p>With 19 years of experience at the Patna High Court, successfully resolved over 850 cases. </p> 
    <div className="hero-action">
        <div className="hero-connect" ><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
    </div>
    </div>
  )
}

export default Hero