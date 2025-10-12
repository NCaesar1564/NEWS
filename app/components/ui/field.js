"use client"

import { useContext } from "react"
import { ArticleContext } from "../../context/ArticleContext"

const Field = ({ type = "text", placeholder = "Chưa đặt tên", disabled = false, name, value}) => {
    const { HandleChange } = useContext(ArticleContext)
    return (
        <div className='w-[70%] h-12 flex justify-center items-center border rounded-md'>
            <input
                required
                name={name}
                type={type}
                value={value}
                placeholder={placeholder || "chưa đặt tên"}
                disabled={disabled}
                className='w-full h-full outline-none p-2'
                onChange={HandleChange} />
        </div>
    )
}

export default Field