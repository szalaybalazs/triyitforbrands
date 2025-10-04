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
      <span>{title}</span>
    </Link>
  );
};

export default News;
