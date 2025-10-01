import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaArrowLeft, FaLastfm } from "react-icons/fa6"

const Category = () => {

    const [slide, setSlide] = useState(0)

    const [category, setCategory] = useState([]);

    const fetchCategory = async () => {
        const reposnse = await fetch("http://localhost:5000/categories");
        const data = await reposnse.json();
        setCategory(data);
    }

    useEffect(() => {

        fetchCategory();
    }, []
    )

    const nextSlide = () => {
        console.log(category.length);
        if(category.length - 8 == slide) return false;
        setSlide(slide + 4);
    }
    
    const prevSlide = () => {
        if(slide == 0) return flase;
        setSlide(slide - 3);

    }

    return (
        <div className='max-w-[1200px] mx-auto '>
            <div className='flex my-3 items-center justify-between'>
                <div className='text-[25px] font-bold'> What's on your mind </div>
                <div className='flex'>
                    <div className=' cursor-pointer flex justify-center items-center 
                        w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2' onClick={prevSlide}> <FaArrowLeft /> </div>

                    <div className=' cursor-pointer flex justify-center items-center 
                    w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2' onClick={nextSlide} > < FaArrowRight /> </div>
                </div>
            </div>
            <div className='flex overflow-hidden'>
                {
                    category.map((cat, index) => {
                        return (

                            <div style={{ transform: `translateX( ${slide * 100}%)` }}

                                className='w-[200px] shrink-0'>
                                <img src={"https://localhost:5000/images/" + cat.image} alt="" />
                            </div>
                        )
                    })}
            </div>
            <hr className='my-4 border-[2px]'></hr>
        </div>
    )
}

export default Category
