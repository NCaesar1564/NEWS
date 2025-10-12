import React from 'react'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'

const Link = ({ first, second, id }) => {
    return (
        <div className='w-[90%] flex justify-start items-center text-2xl gap-x-2 pt-2'>
            <a className='font-semibold' href='/'>Trang chủ</a>
            <MdOutlineKeyboardArrowRight size={30} />
            <p>{first}</p>
            {second || id ? <MdOutlineKeyboardArrowRight /> : <p></p>}
            <p>{second}</p>
            <a href='' className='underline text-blue-800'>{id}</a>
        </div>
    )
}

export default Link