import Article from './Article'
export async function generateMetadata({ params, searchParams }, parent) {
    const id = (await params).id
    const post = await fetch(`http://localhost:8080/product/${id}`)
        .then((res) => res.json()
        )

    return {
        title: post.name,
        description: post.description,
    }
}
export default function page() { return <Article /> }