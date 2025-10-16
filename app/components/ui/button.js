//go to create page
const AddArticleButton = () => {
  return (
    <a href={`/article/add/`} className='border text-nowrap h-6 p-2 font-bold rounded-xl bg-green-400'>Thêm bài báo</a>
  )
}
const AddCategoryButton = () => {
  return (
    <a href={`/category/add/`} className='border text-nowrap h-6 p-2 font-bold rounded-xl bg-green-400'>Thêm danh mục</a>
  )
}
//create S.T.
const SubmitButton = ({ name }) => {
  return (
    <button className='p-2 bg-blue-700 text-white font-semibold rounded-xl cursor-pointer' type='submit'>Gửi {name}</button>
  )
}

export { AddArticleButton, AddCategoryButton, SubmitButton }