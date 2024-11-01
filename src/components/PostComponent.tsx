import { Post } from "@/utils/interface";
import Link from "next/link";
import { Lilita_One, VT323 } from "next/font/google";

interface Props {
    post: Post;
}

const font = Lilita_One({ weight: "400", subsets: ["latin"] });
const datefont = VT323({ weight: "400", subsets: ["latin"] });

const PostComponent = ({ post }: Props) => {
    return (
        <div className="mb-8 p-6 border border-gray-300 rounded-lg shadow-md bg-white dark:bg-gray-800 dark:border-gray-700 transition-all hover:shadow-lg hover:bg-secondary hover:text-white md:max-w-sm lg:max-w-md">
          <Link href={`/posts/${post?.slug?.current}`}>
            <div className="cursor-pointer flex flex-col gap-2">
              <h2 className={`${font.className} text-3xl font-bold tracking-wide text-accent transition-all`}>
                {post?.title}
              </h2>
              <p className={`${datefont.className} text-xs font-mono text-secondary mb-4`}>
                {new Date(post?.publishedAt).toDateString()}
              </p>
              <p className="text-base text-gray-700 dark:text-gray-300 leading-snug line-clamp-3">
                {post?.excerpt}
              </p>
            </div>
          </Link>
          <div className="flex flex-wrap gap-2 mt-4">
            {post?.tags?.map((tag, index) => (
              <span
                key={tag?._id || index}
                className="bg-black text-secondary px-2 py-1 rounded-md text-xs font-semibold"
              >
                {tag?.name}
              </span>
            ))}
          </div>
        </div>
    );
};

export default PostComponent;
