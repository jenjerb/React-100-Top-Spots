import React from 'react';   //child component

  
const TopSpot = ({ name, description, location, image }) => {
  const link = `https://maps.google.com/?q=${location}`;
  const altText = `${name} Image`;
  const imageURL = image || "https://i.pinimg.com/originals/db/3a/25/db3a2574e46bc1a88a2b838bb349281b.jpg" //fallback image
  
  return (
  <div data-testid="topspot" className="topspot">
    <h4>{name}</h4>
    <p>{description}</p>
        <a 
          className='btn btn-primary' 
          href={link}
          target="_blank" 
          rel="noopener noreferrer"
        >
          <img src={imageURL} alt={altText} style={{ width: '150px', borderRadius:'8px'}} />
        </a>
  </div>
  )
};


export default TopSpot;


