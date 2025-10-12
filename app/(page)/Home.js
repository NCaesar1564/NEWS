"use client"
import { useContext } from "react"
import Title from "../components/layout/Title"
import { Card } from '../components/ui/card'
import { AppContext } from "../context/AppContext"
export const Home = () => {
  const { listPage } = useContext(AppContext)
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-[90%] h-[90%] flex flex-col justify-start gap-3 relative border">
        <Title name="Trang Chủ" />
        <div className="flex justify-center items-start gap-5">
          {listPage.map((data) => (
            <div key={data.id} className="bg-transparent">
              <Card nameCard={data.nameCard} slug={data.slug} className={data.className}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
