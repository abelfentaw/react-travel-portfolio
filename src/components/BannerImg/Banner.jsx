import React from 'react'

const Banner = ({img}) => {
    const bgImage={
        backgroundImage:`url(${img})`,
        backgroundSize:'cover',
        backgroundPosition:'center',
        height:'400px'
    }
  return (
    <div
    data-aos="zoom-in" 
    className='h-100 md:min-h-200 w-full z-auto'
    style={bgImage}>
<img src={img} alt="No Image" />
    </div>
  )
}

export default Banner