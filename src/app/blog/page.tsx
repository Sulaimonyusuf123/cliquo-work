import BlogHeader from "@/components/BlogHeader"
import PostComponent from "@/components/PostComponent"
import { client } from "@/sanity/lib/client"
import { Post } from "@/utils/interface"

async function getPosts(){
  const query = `*[_type == "post"]{
  title,
  slug,
  publishedAt,
  excerpt,
  _id,
  tags[]->{
    _id,
    slug,
    name
  }
}`
const data = await client.fetch(query)
return data
}

export const revalidate = 60;

export default async function Blog() {
  const posts: Post[] = await getPosts()
  return (
    <div className="container ">
      <BlogHeader title="Articles" tags />
      {posts?.length > 0 && posts?.map((post) => (
        <PostComponent key={post?._id} post={post} />
      ))}
    </div>
  )
}
