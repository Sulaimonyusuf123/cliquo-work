import BlogHeader from "@/components/BlogHeader";
import { client } from "@/sanity/lib/client";
import { Post } from "@/utils/interface";
import React from "react";
import { VT323 } from "next/font/google";
import Link from "next/link";
import { PortableText } from "next-sanity";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { notFound } from 'next/navigation'

interface Params {
  params: {
    slug: string;
  };
}

const datefont = VT323({ weight: "400", subsets: ["latin"] });

// Fetch post by slug using parameterized query
async function getPostBySlug(slug: string) {
  const query = `*[_type == "post" && slug.current == $slug][0]{
    title,
    slug,
    publishedAt,
    excerpt,
    _id,
    body,
    tags[]->{_id, slug, name}
  }`;

  return client.fetch(query, { slug });
}

export const revalidate = 60;

export default async function Page({ params }: Params) {
  const post: Post = await getPostBySlug(params?.slug);

  if (!post) {
    notFound()
  }
  return (
    <div>
      <BlogHeader title={post?.title} />
      <div className="mx-auto p-4 text-center max-w-2xl">
        <p className={`${datefont.className} my-2 text-secondary`}>
          {new Date(post?.publishedAt).toDateString()}
        </p>

        <div className="w-full mt-5 flex flex-wrap justify-center gap-2">
          {post?.tags?.map((tag) => (
            <Link key={tag?._id} href={`/tag/${tag?.slug?.current}`}>
              <span className="text-secondary mr-2">#{tag?.name}</span>
            </Link>
          ))}
        </div>

        <div className={`${richTextStyles}`}>
          <PortableText
            value={post?.body}
            components={myPortableTextComponents}
          />
        </div>
      </div>
    </div>
  );
}

// Define custom PortableText components for additional flexibility
const myPortableTextComponents = {
  types: {
    image: ({ value }: any) => (
      <Image alt="Post" src={urlFor(value).url()} width={700} height={700} />
    ),
  },
};

const richTextStyles = `
  prose prose-invert prose-purple mt-8 max-w-none 
  text-justify prose-h1:text-3xl prose-h1:font-semibold 
  prose-h2:text-2xl prose-h2:font-semibold 
  prose-h3:text-xl prose-h3:font-medium 
  prose-p:leading-7 prose-li:my-2 prose-li:list-disc prose-li:leading-7
`;
