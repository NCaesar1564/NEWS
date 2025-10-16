"use client"

import { useContext } from "react"
import { ArticleContext } from "../../context/ArticleContext"
import { CategoryContext } from "../../context/CategoryContext"

const Field = ({ type = "text", placeholder = "Chưa đặt tên", name, value }) => {
    const { HandleChange: HandleArticleChange } = useContext(ArticleContext)
    const { HandleChange: HandleCategoryChange } = useContext(CategoryContext)

    const HandleChange = (e) => {
        HandleArticleChange?.(e)
        HandleCategoryChange?.(e)
    }

    return (
        <div className='w-[70%] h-12 flex justify-center items-center border rounded-md'>
            <input
                required
                name={name}
                type={type}
                value={value}
                placeholder={placeholder || "chưa đặt tên"}
                className='w-full h-full outline-none p-2'
                onChange={HandleChange} />
        </div>
    )
}

export default Field