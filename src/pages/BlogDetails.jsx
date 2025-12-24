import React from 'react'
import { useLocation } from 'react-router-dom'
import BlogsComp from '../components/Blogs/BlogsComp'

const BlogDetails = () => {
  const location =useLocation()
  const { image, title, description, author, date }=location.state
  console.log(location.state)
  return (
    <div className='min-h-135 pt-20 '>
      <div className='h-105 overflow-hidden'>
        <img src={image} alt=""
        className='mx-auto h-100 w-full 
        transition duration-300 hover:scale-110' />      </div>
      <div className=' pb-14'>
        <p className='text-slate-600 text-sm py-3'>
        Writter by {author} on date {date}
        </p>
        <h1 className='text-2xl font-semibold mb-10 '>{title}</h1>
        <p className='tracking-wide leading-8'>{description} <br />
          Lorem ipsum dolor sit amet consectetur
           adipisicing elit. Eum, itaque velit esse
            rem consequatur explicabo, dolor commodi 
            omnis cupiditate labore modi id laborum 
            ut ea illo sit facilis, debitis quis
            Lorem ipsum dolor sit amet consectetur
           adipisicing elit. Eum, itaque velit esse
            rem consequatur explicabo, dolor commodi 
            omnis cupiditate labore modi id laborum 
            ut ea illo sit facilis, debitis quis
            Lorem ipsum dolor sit amet consectetur
           adipisicing elit. Eum, itaque velit esse
            rem consequatur explicabo, dolor commodi 
            omnis cupiditate labore modi id laborum 
            ut ea illo sit facilis, debitis quis
            Lorem ipsum dolor sit amet consectetur
           adipisicing elit. Eum, itaque velit esse
            rem consequatur explicabo, dolor commodi 
            omnis cupiditate labore modi id laborum 
            ut ea illo sit facilis, debitis quis
            </p>
      </div>
      <BlogsComp/>
    </div>
  )
}

export default BlogDetails