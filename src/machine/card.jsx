import React from 'react'

const Card = ({item}) => {
   console.log();
   
    
    
  return (
    <div style={{height:"200px", width:"200px",border:"1px solid black", gap:"20px"}}>
      <img src={item.picture.large} alt="image" height="100%" width="100%" />
    </div>
  )
}

export default Card
