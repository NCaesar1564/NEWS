import Article from './Article'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const { id } = params

  const res = await fetch(`http://localhost:8080/product/${id}`, {
    cache: 'no-store',
  })

  const data = await res.json()
  const product = Array.isArray(data?.data) ? data.data[0] : data?.data

  return {
    title: product?.name || 'Sản phẩm',
    description: product?.description || 'Không có mô tả',
  }
}

export default function Page() {
  return <Article />
}
