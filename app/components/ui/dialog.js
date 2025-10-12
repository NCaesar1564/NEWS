"use client"

import { useContext } from "react"
import { ArticleContext } from "../../context/ArticleContext"

const Dialog = () => {
    const { HandleDialog, HandleDelete, selectedId } = useContext(ArticleContext)
    return (
        <div className='z-40 w-full h-screen  flex justify-center items-center absolute top-0 right-0'>
            <div className='z-30 w-[40%] h-[30%] bg-white brightness-95 flex flex-col justify-center items-center gap-y-10 rounded-lg shadow-[2px, 2px,2px,2px, #fff]'>
                <p className='text-sm text-black'>Bạn có muốn xóa vĩnh viễn bài viết này không?</p>
                <div className="flex justify-center items-center gap-x-20">
                    <button className="w-[5vw] h-[5vh] bg-red-600 hover:brightness-200 text-white cursor-pointer" onClick={() => HandleDelete(selectedId)}>Có</button>
                    <button className="w-[5vw] h-[5vh] bg-green-500 hover:brightness-200 text-white cursor-pointer" onClick={HandleDialog}>Không</button>
                </div>
            </div>
        </div>
    )
}

export default Dialog