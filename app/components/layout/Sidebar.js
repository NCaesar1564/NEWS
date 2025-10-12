"use client"
import { useContext } from 'react'
import { IoMenuSharp } from "react-icons/io5";
import { AppContext } from '../../context/AppContext';
const Sidebar = () => {
    const { HandleOpen, sidebar, listPage } = useContext(AppContext)
    return (
        <div className={`w-[15vw] h-full flex flex-col justify-center items-start absolute`}>
            <button className='cursor-pointer absolute top-[0.8vh] left-[1vw] z-0' onClick={HandleOpen}><IoMenuSharp size={40} /></button>
            <div className={`transition-discrete duration-500 h-full flex flex-col gap-3 justify-start items-start  bg-green-500 text-black overflow-hidden text-nowrap z-10 shadow-[4px_0_10px_rgba(0,0,0,0.3)] ${sidebar ? 'w-full pl-2' : 'w-0'}`}>
                <button className='cursor-pointer ml-[0.5vw] mt-[0.8vh]' onClick={HandleOpen}><IoMenuSharp size={40} /></button>
                {listPage.map((a) => (
                    <a
                        key={a.id}
                        href={a.slug}
                        className='font-bold text-xl after:w-0 after:bg-black after:h-[2px] flex flex-col items-end hover:after:w-full after:transition-all'>
                        {a.nameCard}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default Sidebar