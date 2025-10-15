// import React from 'react'
// import './MyWork.css'
// import mywork_data from '../../assets/mywork_data'
// import arrow_icon from '../../assets/arrow_icon.png'

// const MyWork = () => {
//   return (
//     <div  id='work'className='mywork'>
//         <div className="mywork-title">
//             <h1>My latest work</h1>
//         </div>
//         <div className="mywork-container">
//             {mywork_data.map((work,index)=>{
//             return <img key={index} src={work.w_img} alt=""   style={{ 
//                                     width: "400px", 
//                                     height: "300px", 
//                                     objectFit: "cover",
//                                     borderRadius: "8px"
//                                 }}/>
//             })}
//         </div>
//         <div className="mywork-showmore">
//             <p>Show More</p>
//             <img src={arrow_icon} alt="" height="30px" width="30px"/>
//         </div>

//     </div>
//   )
// }

// export default MyWork

import React, { useState } from 'react'
import './MyWork.css'
import mywork_data from '../../assets/mywork_data'
import arrow_icon from '../../assets/arrow_icon.png'

const MyWork = () => {
  const [showAll, setShowAll] = useState(false);
  
  // Show only first 3 items initially, then all when showMore is clicked
  const displayedWork = showAll ? mywork_data : mywork_data.slice(0, 3);

  return (
    <div id='work' className='mywork'>
      <div className="mywork-title">
        <h1>Case Studies</h1>
        <p>Explore my recent successful legal representations</p>
      </div>
      
      <div className="mywork-container">
        {displayedWork.map((work, index) => {
          return (
            <div key={index} className="mywork-item">
              <img 
                src={work.w_img} 
                alt={work.w_name} 
                style={{ 
                  width: "100%", 
                  height: "250px", 
                  objectFit: "cover",
                  borderRadius: "8px"
                }}
              />
              <div className="mywork-content">
                <h3>{work.w_name}</h3>
                <p>{work.w_desc}</p>
                <div className="mywork-details">
                  <span className="case-type">{work.w_category}</span>
                  <span className="case-year">{work.w_year}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {mywork_data.length > 3 && (
        <div 
          className="mywork-showmore" 
          onClick={() => setShowAll(!showAll)}
        >
          <p>{showAll ? 'Show Less' : 'Show More'}</p>
          <img 
            src={arrow_icon} 
            alt="" 
            height="30px" 
            width="30px"
            style={{ 
              transform: showAll ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.3s ease'
            }}
          />
        </div>
      )}
    </div>
  )
}

export default MyWork