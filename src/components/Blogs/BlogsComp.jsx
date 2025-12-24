import React from 'react'
import BlogsCard from './BlogsCard.jsx'
import axum1 from '../../assets/axum1.jpg'
import lal from '../../assets/lal.jpg'
import tana1 from '../../assets/tana1.jpg'

const BlogsComp = () => {
    const BlogsData=[
        {
            id:1,
            title:'Top Places To Visti lalibela',
            image:lal,
            description:'Lalibela is renowned for its extraordinary rock-hewn churches, carved directly out of solid volcanic rock in the 12th and 13th centuries. Often referred to as the “New Jerusalem,” the town was designed as a spiritual center and pilgrimage destination for Christians who could not travel to the Holy Land. The interconnected churches, tunnels, and trenches demonstrate remarkable architectural skill and spiritual devotion, and Lalibela remains an active place of worship and a UNESCO World Heritage Site.',
            author:'Abel Fentaw',
            date:'December, 2025'
        },
        {
            id:2,
            title:'Top Places To Visti Axum',
            image:axum1,
            description:'Axum is one of Ethiopia’s most ancient and historically significant cities, known as the center of the Aksumite Empire, which was one of the great civilizations of the ancient world. It is famous for its towering stone stelae, royal tombs, and archaeological remains that reflect advanced engineering and trade networks linking Africa, the Middle East, and the Mediterranean. Axum is also a deeply religious city, believed to be the resting place of the Ark of the Covenant, making it an important pilgrimage site for Ethiopian Orthodox Christians.',
            author:'Dagmawit Fentaw',
            date:'January, 2025'
        },
        {
            id:3,
            title:'Top Places To Visti Tana Lake',
            image:tana1,
            description:'Lake Tana is the largest lake in Ethiopia and the source of the Blue Nile River, playing a vital role in the country’s natural and cultural heritage. The lake is surrounded by lush landscapes and dotted with islands that host ancient monasteries, many of which preserve centuries-old manuscripts and religious art. With its rich biodiversity, scenic beauty, and historical importance, Lake Tana is both a major tourist attraction and a key resource for local communities.',
            author:'Samrawit Fentaw',
            date:'November, 2025'
        }
    ]
  return (
    <div
    data-aos='fade-up'
     className='p-1'>
        <h1
        className='my-8 border-l-8 border-cyan-400/50
        py-2 pl-2 text-3xl font-bold'>
        Our Latest Blog
         </h1>
         <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'>
            {
                BlogsData.map((items, index)=>(
                <BlogsCard key={index} {...items}/>

                ))
            }
         </div>
        </div>
  )
}

export default BlogsComp