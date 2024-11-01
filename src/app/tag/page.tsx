import BlogHeader from '@/components/BlogHeader';
import { client } from '@/sanity/lib/client';
import { Tag } from '@/utils/interface';
import Link from 'next/link';
import React from 'react';

async function getAllTags() {
    const query = `*[_type == "tag"]{
        name,
        slug,
        _id,
        "postCount": count(*[_type == "post" && references("tags", ^._id)])
    }`;

    const tags = client.fetch(query);
    return tags;
}

export const revalidate = 60;

export default async function page() {
    const tags: Tag[] = await getAllTags();
    return (
        <div className="p-4">
            <BlogHeader title="Tags" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {tags?.length > 0 && tags?.map((tag) => (
                    <Link key={tag?._id} href={`/tag/${tag?.slug?.current}`}>
                        <div className="mb-2 p-4 text-center text-sm lowercase border border-gray-300 rounded-md transition duration-300 ease-in-out hover:bg-secondary hover:text-white hover:shadow-lg">
                            <span className="font-semibold">{tag?.name}</span>
                            <span className="block text-gray-400">{tag?.postCount} Posts</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
