import Blog from '@/app/blog/page'
import BlogHeader from '@/components/BlogHeader'
import PostComponent from '@/components/PostComponent'
import { client } from '@/sanity/lib/client'
import { Post } from '@/utils/interface'
import React from 'react'

async function getPostByTag(tag: string) {
    const query = `*[_type == "post" && references(*[_type == "tag" && slug.current == "${tag}"]._id)]{
    title,
    slug,
    publishedAt,
    excerpt,
    _id,
    body,
    tags[]->{_id, slug, name}
  }`

    const data = await client.fetch(query)
    return data
}

export const revalidate = 60;

interface Params {
    params: {
      slug: string;
    };
  }
  

export default async function page({params}: Params) {
    const post: Array<Post> = await getPostByTag(params.slug)
  return (
    <div>
      <BlogHeader title={`#${params.slug}`} tags />
      <div>
        {post?.length > 0 && post?.map((post) => (
          <PostComponent key={post?._id} post={post} />
        ))}
      </div>
    </div>
  )
}
