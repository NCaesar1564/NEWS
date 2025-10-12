"use client"

import { useContext } from "react"
import { ArticleContext } from "../../../context/ArticleContext"
import Sidebar from "../../../components/layout/Sidebar"
import { AddArticleButton } from "../../../components/ui/button"
import { ArticleTableActive } from "../../../components/ui/table"
import Title from "../../../components/layout/Title"
import Dialog from "../../../components/ui/dialog"
export default function All() {
  const { dialog } = useContext(ArticleContext)
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-[90%] h-[90%]  flex flex-row items-start gap-3 relative">
        <div className="w-full flex transition-all shadow-2xl ">
          <Sidebar />
          <span className="absolute h-6 top-3 right-5">
            <AddArticleButton />
          </span>
          <div className="w-full h-full flex flex-col items-center justify-center gap-0">
            <Title name="Quản Lý Bài Viết" />
            <ArticleTableActive />
          </div>
        </div>
      </div>
      {dialog ? <Dialog /> : <></>}
    </div>
  );
}
