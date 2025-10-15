// import React from 'react'
// import './Footer.css'
// import footer_logo from '../../assets/footer_logo.png'
// import user_icon from '../../assets/user_icon.svg'

// const Footer = () => {
//   return (
//     <div className='footer'>
// <div className="footer-top">
//     <div className="footer-top-left">
//         <img src={footer_logo} alt="" height="70px" width="70px" />
//         <p>Committed to delivering principled legal representation at the Patna High Court, focusing on strategic solutions and client-centered advocacy for optimal outcomes.</p>
//     </div>
//     <div className="footer-top-right">
//         <div className="footer-email-input">
//             <img src={user_icon} alt="" />
//             <input type="email" placeholder='Enter your email'/>
//         </div>
//         <div className="footer-subscribe">Stay Informed</div>
//     </div>
// </div>
// <hr/>
// <div className="footer-bottom">
// <p className="footer-bottom-left">
//     © {new Date().getFullYear()} Advocate Pramod Kumar Chakravarti. All rights reserved.
// </p>
// <div className="footer-bottom-right">
//     <p>Legal Disclaimer</p>
//     <p>Privacy Policy</p>
//     <p>Schedule Consultation</p>
// </div>
// </div>
//     </div>
//   )
// }

// export default Footer
import React, { useState } from 'react'
import './Footer.css'
import footer_logo from '../../assets/footer_logo.png'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email) {
      alert('Please enter your email address.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Here you can add your subscription logic
    // For example: API call to your backend or email service
    console.log('Subscribing email:', email);
    
    // Show success message
    alert('Thank you for subscribing! You will receive legal updates and insights.');
    
    // Clear the input
    setEmail('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubscribe();
    }
  };

  return (
    <div className='footer'>
      <div className="footer-top">
        <div className="footer-top-left">
          <img src={footer_logo} alt="" height="70px" width="70px" />
          <p>Committed to delivering principled legal representation at the Patna High Court, focusing on strategic solutions and client-centered advocacy for optimal outcomes.</p>
        </div>
        <div className="footer-top-right">
          <div className="footer-email-input">
            <img src={user_icon} alt="" />
            <input 
              type="email" 
              placeholder='Enter your email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={handleKeyPress}
            />
          </div>
          <div className="footer-subscribe" onClick={handleSubscribe}>
            Stay Informed
          </div>
        </div>
      </div>
      <hr/>
      <div className="footer-bottom">
        <p className="footer-bottom-left">
          © {new Date().getFullYear()} Advocate Pramod Kumar Chakravarti. All rights reserved.
        </p>
        <div className="footer-bottom-right">
          <p>Legal Disclaimer</p>
          <p>Privacy Policy</p>
          <p>Schedule Consultation</p>
        </div>
      </div>
    </div>
  )
}

export default Footer