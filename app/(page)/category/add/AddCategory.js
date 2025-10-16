"use client"
import Field from '../../../components/ui/field'
import Link from '../../../components/ui/link'
import { SubmitButton } from '../../../components/ui/button'
import { useContext } from 'react'
import { CategoryContext } from '../../../context/CategoryContext'

export default function AddCategory() {
  const { HandleCreate, newCategory } = useContext(CategoryContext)
  return (
    <form className='min-w-full flex flex-col justify-center items-center gap-4' onSubmit={HandleCreate}>
      <Link first="danh mục" second="thêm" href={"/category/all"} />
      <div className='flex flex-col items-center w-full gap-y-4'>
        <Field type="text" placeholder="tên danh mục" name="name" />
        <Field type="text" placeholder="mô tả" name="description" />
      </div>
      <div>
        <SubmitButton name={"danh mục"} />
      </div>
    </form>
  )
}