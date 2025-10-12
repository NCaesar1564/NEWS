"use client"
import { useContext } from "react";
import { ArticleContext } from "../../context/ArticleContext";
import { IoEyeSharp } from "react-icons/io5";
export const ArticleTable = () => {
  const { content, article, HandleMouseEnter, HandleMouseLeave, HandleHide, HandleDialog } = useContext(ArticleContext)
  return (
    <div className="w-[90vw] max-h-[90vh] overflow-y-auto flex justify-start items-end overflow-x-hidden">
      <div className="w-full border border-gray-400 rounded-md overflow-hidden">
        <div className="max-h-[82.5vh] overflow-y-auto">
          <table className="border-collapse border border-gray-400 text-center border-y-0 ">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-400 text-green-600 px-4 py-2">STT</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Tên bài báo</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Mô tả</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Hình ảnh</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Tác giả</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Định dạng</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Thao tác</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Bài viết</th>
              </tr>
            </thead>
            <tbody >
              {article.map((a, index) => (
                <tr className={`w-full min-h-[8vh] max-h-[8vh]  ${!a.hide ? `bg-white` : `bg-gray-200`}`} key={a._id}>
                  <td className="border border-gray-400 px-4 py-2 min-w-[5vw] font-semibold text-2xl">{index + 1}</td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[15vw] max-w-[15vw]  group relative">
                    <p className="truncate font-semibold text-start cursor-pointer text-xl">{a.name}</p>
                    <span className="w-[15vw] absolute hidden group-hover:block bg-gray-800 text-white text-start p-2 rounded text-xs left-0 top-2 mt-1 z-10 opacity-0 group-hover:opacity-100 text-wrap">
                      {a.name}
                    </span>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[20vw] max-w-[20vw] group relative">
                    <p className="truncate font-semibold text-start cursor-pointer">{a.description}</p>
                    <span className="w-[20vw] absolute hidden group-hover:block bg-gray-800 text-white text-start p-2 rounded text-xs left-0 top-2 mt-1 z-10 opacity-0 group-hover:opacity-100 text-wrap">
                      {a.description}
                    </span>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[15vw] max-w-[15vw]">
                    <img src={a.image || "https://thumbs.dreamstime.com/b/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available-236105299.jpg"} className="w-[15vw] h-[10vh]" alt={a.name} />
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[8vw] max-w-[8vw] truncate font-semibold">{a.author}</td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[10vw] font-semibold">{a.format}</td>
                  <td className={`border border-gray-400 px-4 py-2 min-w-[10vw] max-w-[10vw] flex flex-wrap gap-[4px] justify-center items-center ${index % 2 === 1 ? 'brightness-120' : ''}`}>
                    <a className="w-[3vw] bg-blue-600 text-white cursor-pointer p-2 rounded-lg" href={`/article/${a._id}`}>Xem</a>
                    <a className="w-[3vw] bg-green-600 text-white cursor-pointer p-2 rounded-lg" href="#">Sửa</a>
                    <button className="w-[3vw] bg-orange-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleHide(a._id, a.hide)}>{a.hide % 2 ? "Hiện" : "Ẩn"}</button>
                    <button className="w-[3vw] bg-red-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleDialog(a._id)}>Xóa</button>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[4vw] max-w-[4vw] truncate cursor-pointer" onMouseEnter={() => HandleMouseEnter(a._id)} onMouseLeave={HandleMouseLeave}>
                    <button ><IoEyeSharp size={30} className="cursor-pointer" /></button>
                    {content === a._id ? (
                      <div dangerouslySetInnerHTML={{ __html: a.content }} className={`w-[70vw] h-[70vh] max-h-[70vh] z-20 overflow-auto absolute top-[10vh] rounded-md left-[10vw] p-2 bg-white border text-xs ${content ? "inline" : "hidden"} `} />
                    ) :
                      (
                        <div></div>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export const ArticleTableActive = () => {
  const { content, articleNoHidden, HandleMouseEnter, HandleMouseLeave, HandleHide, HandleDialog } = useContext(ArticleContext)
  return (
    <div className="w-[90vw] max-h-[90vh] overflow-y-auto flex justify-start items-end overflow-x-hidden">
      <div className="w-full border border-gray-400 rounded-md overflow-hidden">
        <div className="max-h-[82.5vh] overflow-y-auto">
          <table className="border-collapse border border-gray-400 text-center border-y-0 ">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-400 text-green-600 px-4 py-2">STT</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Tên bài báo</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Mô tả</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Hình ảnh</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Tác giả</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Định dạng</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Thao tác</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Bài viết</th>
              </tr>
            </thead>
            <tbody >
              {articleNoHidden.map((a, index) => (
                <tr className={`w-full min-h-[8vh] max-h-[8vh]  ${a.hide % 2 === 0 ? `bg-white` : `bg-gray-200`}`} key={a._id}>
                  <td className="border border-gray-400 px-4 py-2 min-w-[5vw] font-semibold text-2xl">{index + 1}</td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[15vw] max-w-[15vw]  group relative">
                    <p className="truncate font-semibold text-start cursor-pointer text-xl">{a.name}</p>
                    <span className="w-[15vw] absolute hidden group-hover:block bg-gray-800 text-white text-start p-2 rounded text-xs left-0 top-2 mt-1 z-10 opacity-0 group-hover:opacity-100 text-wrap">
                      {a.name}
                    </span>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[20vw] max-w-[20vw] group relative">
                    <p className="truncate font-semibold text-start cursor-pointer">{a.description}</p>
                    <span className="w-[20vw] absolute hidden group-hover:block bg-gray-800 text-white text-start p-2 rounded text-xs left-0 top-2 mt-1 z-10 opacity-0 group-hover:opacity-100 text-wrap">
                      {a.description}
                    </span>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[15vw] max-w-[15vw]">
                    <img src={a.image || "https://thumbs.dreamstime.com/b/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available-236105299.jpg"} className="w-[15vw] h-[10vh]" alt={a.name} />
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[8vw] max-w-[8vw] truncate font-semibold">{a.author}</td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[10vw] font-semibold">{a.format}</td>
                  <td className={`border border-gray-400 px-4 py-2 min-w-[10vw] max-w-[10vw] flex flex-wrap gap-[4px] justify-center items-center ${index % 2 === 1 ? 'brightness-120' : ''}`}>
                    <a className="w-[3vw] bg-blue-600 text-white cursor-pointer p-2 rounded-lg" href={`/article/${a._id}`}>Xem</a>
                    <a className="w-[3vw] bg-green-600 text-white cursor-pointer p-2 rounded-lg" href="#">Sửa</a>
                    <button className="w-[3vw] bg-orange-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleHide(a._id, a.hide)}>Ẩn</button>
                    <button className="w-[3vw] bg-red-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleDialog(a._id)}>Xóa</button>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[4vw] max-w-[4vw] truncate cursor-pointer" onMouseEnter={() => HandleMouseEnter(a._id)} onMouseLeave={HandleMouseLeave}>
                    <button ><IoEyeSharp size={30} className="cursor-pointer" /></button>
                    {content === a._id ? (
                      <div dangerouslySetInnerHTML={{ __html: a.content }} className={`w-[70vw] h-[70vh] max-h-[70vh] z-20 overflow-auto absolute top-[10vh] rounded-md left-[10vw] p-2 bg-white border text-xs ${content ? "inline" : "hidden"} `} />
                    ) :
                      (
                        <div></div>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export const ArticleTableInActive = () => {
  const { content, articleHidden, HandleMouseEnter, HandleMouseLeave, HandleHide, HandleDialog } = useContext(ArticleContext)
  return (
    <div className="w-[90vw] max-h-[90vh] overflow-y-auto flex justify-start items-end overflow-x-hidden">
      <div className="w-full border border-gray-400 rounded-md overflow-hidden">
        <div className="max-h-[82.5vh] overflow-y-auto">
          <table className="border-collapse border border-gray-400 text-center border-y-0 ">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-400 text-green-600 px-4 py-2">STT</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Tên bài báo</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Mô tả</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Hình ảnh</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Tác giả</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Định dạng</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Thao tác</th>
                <th className="border border-gray-400 text-green-600 px-4 py-2">Bài viết</th>
              </tr>
            </thead>
            <tbody >
              {articleHidden.map((a, index) => (
                <tr className={`w-full min-h-[8vh] max-h-[8vh]  ${a.hide % 2 === 0 ? `bg-white` : `bg-gray-200`}`} key={a._id}>
                  <td className="border border-gray-400 px-4 py-2 min-w-[5vw] font-semibold text-2xl">{index + 1}</td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[15vw] max-w-[15vw]  group relative">
                    <p className="truncate font-semibold text-start cursor-pointer text-xl">{a.name}</p>
                    <span className="w-[15vw] absolute hidden group-hover:block bg-gray-800 text-white text-start p-2 rounded text-xs left-0 top-2 mt-1 z-10 opacity-0 group-hover:opacity-100 text-wrap">
                      {a.name}
                    </span>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[20vw] max-w-[20vw] group relative">
                    <p className="truncate font-semibold text-start cursor-pointer">{a.description}</p>
                    <span className="w-[20vw] absolute hidden group-hover:block bg-gray-800 text-white text-start p-2 rounded text-xs left-0 top-2 mt-1 z-10 opacity-0 group-hover:opacity-100 text-wrap">
                      {a.description}
                    </span>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[15vw] max-w-[15vw]">
                    <img src={a.image || "https://thumbs.dreamstime.com/b/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available-236105299.jpg"} className="w-[15vw] h-[10vh]" alt={a.name} />
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[8vw] max-w-[8vw] truncate font-semibold">{a.author}</td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[10vw] font-semibold">{a.format}</td>
                  <td className={`border border-gray-400 px-4 py-2 min-w-[10vw] max-w-[10vw] flex flex-wrap gap-[4px] justify-center items-center ${index % 2 === 1 ? 'brightness-120' : ''}`}>
                    <a className="w-[3vw] bg-blue-600 text-white cursor-pointer p-2 rounded-lg" href={`/article/${a._id}`}>Xem</a>
                    <a className="w-[3vw] bg-green-600 text-white cursor-pointer p-2 rounded-lg" href="#">Sửa</a>
                    <button className="w-[3vw] bg-orange-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleHide(a._id, a.hide)}>Hiện</button>
                    <button className="w-[3vw] bg-red-600 text-white cursor-pointer p-2 rounded-lg" onClick={() => HandleDialog(a._id)}>Xóa</button>
                  </td>
                  <td className="border border-gray-400 px-4 py-2 min-w-[4vw] max-w-[4vw] truncate cursor-pointer" onMouseEnter={() => HandleMouseEnter(a._id)} onMouseLeave={HandleMouseLeave}>
                    <button ><IoEyeSharp size={30} className="cursor-pointer" /></button>
                    {content === a._id ? (
                      <div dangerouslySetInnerHTML={{ __html: a.content }} className={`w-[70vw] h-[70vh] max-h-[70vh] z-20 overflow-auto absolute top-[10vh] rounded-md left-[10vw] p-2 bg-white border text-xs ${content ? "inline" : "hidden"} `} />
                    ) :
                      (
                        <div></div>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};