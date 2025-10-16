"use client"
import { useContext } from "react";
import { CategoryContext } from "../../../../context/CategoryContext";
export const CategoryTableActive = () => {
    const { categoryNoHidden, HandleDialog, HandleHide } = useContext(CategoryContext)
  
    return (
      <div className="w-[90vw] max-h-[90vh] overflow-y-auto flex justify-start items-end overflow-x-hidden">
        <div className="w-full border border-gray-400 rounded-md overflow-hidden">
          <div className="max-h-[82.5vh] overflow-y-auto">
            <table className="border-collapse border border-gray-400 text-center border-y-0 ">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border border-gray-400 text-green-600 px-4 py-2">STT</th>
                  <th className="border border-gray-400 text-green-600 px-4 py-2">Tên danh mục</th>
                  <th className="border border-gray-400 text-green-600 px-4 py-2">Mô tả</th>
                  <th className="border border-gray-400 text-green-600 px-4 py-2">Thao tác</th>
                </tr>
              </thead>
              <tbody >
                {categoryNoHidden.map((c, index) => (
                  <tr className={`w-full min-h-[8vh] max-h-[8vh]  ${!c.hide ? `bg-white` : `bg-gray-200`}`} key={c._id}>
                    <td className="border border-gray-400 px-4 py-2 min-w-[9vw] font-semibold text-2xl">{index + 1}</td>
                    <td className="border border-gray-400 px-4 py-2 min-w-[40vw] max-w-[15vw] group relative">{c.name}</td>
                    <td className="border border-gray-400 px-4 py-2 min-w-[30vw] max-w-[20vw] group relative">{c.description}</td>
                    <td className={`border border-gray-400 px-4 py-2 min-w-[10vw] max-w-[10vw] flex flex-wrap gap-[4px] justify-center items-center ${index % 2 === 1 ? 'brightness-120' : ''}`}>
                      <a className="w-[3vw] bg-blue-600 text-white cursor-pointer p-2 rounded-lg" href={`/article/${c._id}`}>Xem</a>
                      <a className="w-[3vw] bg-green-600 text-white cursor-pointer p-2 rounded-lg" href="#">Sửa</a>
                      <button className="w-[3vw] bg-orange-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleHide(c._id, c.hide)}>{c.hide % 2 ? "Hiện" : "Ẩn"}</button>
                      <button className="w-[3vw] bg-red-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleDialog(c._id)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )
  }