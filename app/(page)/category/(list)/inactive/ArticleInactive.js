"use client"

import { useContext } from "react"
import { CategoryContext } from "../../../../context/CategoryContext"
import { AddCategoryButton } from "../../../../components/ui/button"
import { CategoryTableActive } from "../../../../components/ui/table/category/categoryInactive"
import Sidebar from "../../../../components/layout/Sidebar"
import Title from "../../../../components/layout/Title"
import { CategoryDialog } from "../../../../components/ui/dialog/category"
export default function Inactive() {
    const { dialog } = useContext(CategoryContext)
    return (
        <div className="w-full h-screen flex justify-center items-center">
            <div className="w-[90%] h-[90%]  flex flex-row items-start gap-3 relative">
                <div className="w-full flex transition-all shadow-2xl ">
                    <Sidebar />
                    <span className="absolute h-6 top-3 right-5">
                        <AddCategoryButton />
                    </span>
                    <div className="w-full h-full flex flex-col items-center justify-center gap-0">
                        <Title name="Quản Lý Danh Mục Bị Ẩn" />
                        <CategoryTableActive />
                    </div>
                </div>
            </div>
            {dialog ? <CategoryDialog /> : <></>}
        </div>
    );
}
