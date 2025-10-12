"use client"
import { useContext } from 'react'
import TinyMCEEditor from '../../../components/editor/editor'
import Field from '../../../components/ui/field'
import Link from '../../../components/ui/link'
import { ArticleContext } from '../../../context/ArticleContext'
import { SubmitButton } from '../../../components/ui/button'
const AddArticle = () => {
  const { HandleCreate } = useContext(ArticleContext);

  return (
    <form className='min-w-full flex flex-col justify-center items-center gap-4' onSubmit={HandleCreate}>
      <Link first="article" second="add" />
      <div className='flex flex-col items-center w-full gap-y-4'>
        <Field type="number" placeholder="Số định dạng" disabled={false} name="format"/>
        <Field type="text" placeholder="tên bài viết" disabled={false} name="name"/>
        <Field type="text" placeholder="mô tả" disabled={false} name="description"/>
        <Field type="text" placeholder="hình ảnh" disabled={false} name="image"/>
        <Field type="text" placeholder="tác giả" disabled={false} name="author"/>
      </div>
      <TinyMCEEditor />
      <div>
        <SubmitButton name={"bài viết"} />
      </div>
    </form>
  )
}

export default AddArticle