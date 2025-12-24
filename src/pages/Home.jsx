import React,{useState} from 'react'
import mainVid from "../assets/video/tana.mp4"
import Hero from '../components/Hero/Heros'
import Places from '../components/Places/Places'
import Banner from '../components/BannerImg/Banner'
import lalibela from '../assets/lalibela.jpg'
import Blogs from './Blogs'
import BannerImage from '../components/BannerImg/BannerImage'
import Testimonial from '../components/Testimonial/Testimonial'
import BannerImg from '../assets/Banner.jpg'
import Popup from '../components/Popup/Popup'

const Home = () => {
  const {orderPopup, setOrderPopup}=useState(false)
  const handleOrderPopup=()=>{
    setOrderPopup(!orderPopup)
  }
  return (
    <div>
      <div className='h-screen w-full overflow-hidden'>
        <video
        autoPlay
        loop
        muted
        className='absolute inset-0 right-0 top-0 h-145 w-full object-cover'>
         <source src={mainVid} type='video/mp4'/>
        </video>
        <div className='relative z-10'>

        </div>
        <Hero/>
      </div>
      <Places handleOrderPopup={handleOrderPopup}/>
      <Banner img={lalibela}/>
      <Blogs/>
      <BannerImage/>
      <Banner img={BannerImg}/>
      <Testimonial/>
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup}/>
    </div>
  )
}

export default Home