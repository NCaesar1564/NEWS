"use client"
import { useContext } from "react"
import Title from "../components/layout/Title"
import { Card } from '../components/ui/card'
import { AppContext } from "../context/AppContext"
export const Home = () => {
  const { listPage } = useContext(AppContext)
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-[90%] h-[90%] flex flex-col justify-start items-center gap-3 relative border ">
        <Title name="Trang Chủ" />
        <div className="w-[55%] flex justify-start items-start gap-5 flex-wrap">
          {listPage.map((data) => (
              <Card key={data.id} nameCard={data.nameCard} slug={data.slug} className={data.className}/>
          ))}
        </div>
      </div>
    </div>
  )
}
