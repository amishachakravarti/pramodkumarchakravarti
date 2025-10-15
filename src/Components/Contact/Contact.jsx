
import React, { useState } from 'react'
import './Contact.css'
import mail_icon from '../../assets/mail_icon.png'
import location_icon from '../../assets/location_icon.png'
import call_icon from '../../assets/call_icon.png'

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    // Get form values
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    // Basic validation
    if (!name || !email || !message) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    formData.append("access_key", "1ca7a36c-c6c9-41d8-b230-7b3585293cbc");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        alert(res.message);
        // Reset form after successful submission
        event.target.reset();
      } else {
        alert('There was an error sending your message. Please try again.');
      }
    } catch (error) {
      alert('There was an error sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id='contact' className='contact'>
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>Prepared to bring 19 years of litigation expertise to your case. Contact me to begin building your strategic legal approach.</p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" height="30px"width="30px"/>
              <p>pramodkr.chakravarti@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" height="30px"width="30px"/><p>+91 8083645611, 9110922723</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" height="30px"width="30px"/> <p>Patna, Bihar</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className='contact-right'>
          <label htmlFor='name'>Your Name</label>
          <input type="text" placeholder='Enter your name' name='name' required />
          <label htmlFor='email'>Your Email</label>
          <input type='email' placeholder='Enter your email' name='email' required />
          <label htmlFor='message'>Write your message here</label>
          <textarea name="message" rows="8" placeholder='Enter your message' required></textarea>
          <button 
            type='submit' 
            className='contact-submit' 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit now'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact