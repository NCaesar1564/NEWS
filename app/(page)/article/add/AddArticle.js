"use client"
import { useContext } from 'react'
import TinyMCEEditor from '../../../components/editor/editor'
import Field from '../../../components/ui/field'
import Link from '../../../components/ui/link'
import { ArticleContext } from '../../../context/ArticleContext'
import { SubmitButton } from '../../../components/ui/button'
import { CategoryContext } from '../../../context/CategoryContext'
const AddArticle = () => {
  const { HandleCreate, HandleChange } = useContext(ArticleContext);
  const { categoryNoHidden } = useContext(CategoryContext)
  return (
    <form className='min-w-full flex flex-col justify-center items-center gap-4' onSubmit={HandleCreate}>
      <Link first="bài báo" second="thêm" href={'/article/all'} />
      <div className='flex flex-col items-center w-full gap-y-4'>
        <Field type="text" placeholder="tên bài viết" name="name" />
        <Field type="text" placeholder="mô tả" name="description" />
        <select className='w-[70%] h-12 border outline-none rounded-md'
          name='category'
          defaultValue=""
          onChange={HandleChange}
          required
        >
          <option>Danh mục</option>
          {categoryNoHidden.map((c) => (
            <option value={c._id} key={c._id} >{c.name}</option>
          ))}
        </select>
        <Field type="text" placeholder="hình ảnh" name="image" />
        <Field type="text" placeholder="tác giả" name="author" />
      </div>
      <TinyMCEEditor />
      <div>
        <SubmitButton name={"bài viết"} />
      </div>
    </form>
  )
}

export default AddArticle