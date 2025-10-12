import { ChevronRight } from "@mynaui/icons-react";
import Image from "next/image";
import Link from "next/link";
import { FunctionComponent } from "react";
import { iArticle } from "./Header";

interface iResourcesProps {}

const getLatestArticles = async (): Promise<iArticle[]> => {
  try {
    const response = await fetch(process.env.HYGRAPH_ENDPOINT!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          query News {
            articles(first: 10, orderBy: publishedAt_DESC) {
              id
              publishedAt
              title 
              slug
              summary
              bannerImage {
                url
              }
            }
          }
        `,
      }),
    });
    const json = await response.json();
    return json.data?.articles ?? [];
  } catch (error: any) {
    console.error("Failed to load articles: ", error.message);
    return [];
  }
};

interface iResourceItemProps extends iArticle {}

const ResourceItem: FunctionComponent<iResourceItemProps> = ({
  slug,
  title,
  summary,
  bannerImage,
}) => {
  return (
    <Link
      href={`/articles/${slug}`}
      className="flex flex-col gap-2 w-72 group h-96 cursor-pointer transition-all border border-slate-200/40 rounded-lg bg-white shadow-xl/3 flex-shrink-0 p-1"
    >
      <div className="flex-2 overflow-hidden rounded-md bg-slate-100">
        <Image
          src={bannerImage.url}
          alt={title}
          width={640}
          height={320}
          objectFit="cover"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col px-3 pb-2 flex-1 flex-shrink-0">
        <h3 className="text-xl font-semibold text-navy group-hover:underline">
          {title}
        </h3>
        <p className="text-sm text-navy/80 font-medium mt-1">{summary}</p>
      </div>
      <div className="h-0 opacity-0 text-sm text-brand md:group-hover:opacity-100 md:group-hover:h-8 transition-all duration-300 flex items-center gap-1 font-semibold pl-3">
        Read More
        <ChevronRight className="size-4 stroke-[2.5px] group-hover:translate-x-0 -translate-x-3 transition-all duration-300" />
      </div>
    </Link>
  );
};

const Resources: FunctionComponent<iResourcesProps> = async () => {
  const latestArticles = await getLatestArticles();
  return (
    <div className="bg-gradient-to-b to-slate-50 pb-16 overflow-hidden">
      <div className="max-w-screen-lg 2xl:max-w-screen-xl mt-6 md:mt-0 mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center">
          Resources
        </h2>
        <p className="text-navy font-medium mt-2 text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
          quos.
        </p>
      </div>
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-4 pb-12 pt-8 scroll-smooth 2xl:px-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:px-[calc((100vw_-_var(--breakpoint-lg))_/_2)] px-6 overflow-x-auto">
          {latestArticles.map((article) => (
            <ResourceItem key={article.id} {...article} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;
