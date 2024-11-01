"use client"

import { Lilita_One } from 'next/font/google';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

interface Props {
    title: string;
    tags?: boolean;
}

const font = Lilita_One({ weight: "400", subsets: ["latin"] });

const BlogHeader = ({ title = "", tags = false }: Props) => {
    const pathname = usePathname();

    return (
        <header className="py-14 px-4 mb-12 text-center border-0">
            {/* Show "Back to Blog" link only if the current path is not "/blog" */}
            {pathname !== "/blog" && (
                <div className="text-center mb-4">
                    <Link href="/blog">
                        <span className="text-purple-800 hover:text-purple-600 text-sm underline">
                            ← Back to Blog
                        </span>
                    </Link>
                </div>
            )}

            <h2 className={`${font.className} uppercase text-4xl font-bold mx-auto max-w-2xl`}>
                {title}
            </h2>

            {tags && (
                <div className="w-full mt-5 flex flex-wrap justify-center gap-2">
                    <Link href={`/tag/`}>
                        <span className="text-purple-800 mr-2 rounded-md text-sm lowercase">#tags</span>
                    </Link>
                </div>
            )}
        </header>
    );
}

export default BlogHeader;
