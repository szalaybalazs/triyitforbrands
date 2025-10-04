import Link from "next/link";
import { FunctionComponent } from "react";

interface iNewsProps {
  title: string;
  slug: string;
}

const News: FunctionComponent<iNewsProps> = ({ title, slug }) => {
  return (
    <Link
      href={`/news/${slug}`}
      className="w-full flex justify-start py-3 font-bold text-white bg-brand mb-2 text-sm px-6"
    >
      <div className="max-w-screen-lg mx-auto w-full">
        <span>{title}</span>
      </div>
    </Link>
  );
};

export default News;
