import React from 'react'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'

const Link = ({ first, second, href }) => {
    return (
        <div className='w-[90%] flex justify-start items-center text-2xl gap-x-2 pt-2'>
            <a className='font-semibold' href='/'>Trang chủ</a>
            <MdOutlineKeyboardArrowRight size={30} />
            <a href={href} className='flex flex-col items-center after:w-0 after:bg-black hover:after:w-full transition duration-500'>{first}</a>
            <MdOutlineKeyboardArrowRight />
            <p>{second}</p>
        </div>
    )
}

export default Link