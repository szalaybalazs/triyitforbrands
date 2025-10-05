import { FunctionComponent } from "react";
import Content from "./Content";
import News from "./News";

interface iHeaderProps {}

const getNews = async (): Promise<iArticle | null> => {
  const response = await fetch(process.env.HYGRAPH_ENDPOINT!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        query News {
          articles(first: 1, orderBy: publishedAt_DESC, where: { type: news}) {
            id
            publishedAt
            title 
            slug
            bannerImage {
              url
            }
          }
        }
      `,
    }),
  });
  const json = await response.json();
  return json.data.articles[0];
};

const getLatestArticle = async (): Promise<iArticle | null> => {
  const response = await fetch(process.env.HYGRAPH_ENDPOINT!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        query News {
          articles(first: 1, orderBy: publishedAt_DESC, where: { type: regular }) {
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
  return json.data?.articles?.[0] ?? null;
};

export interface iArticle {
  id: string;
  publishedAt: string;
  title: string;
  slug: string;
  summary?: string;
  bannerImage: {
    url: string;
  };
}

const Header: FunctionComponent<iHeaderProps> = async () => {
  const [news, latestArticle] = await Promise.all([
    getNews(),
    getLatestArticle(),
  ]);

  return (
    <>
      {news && <News {...news} />}
      <div className="w-full backdrop-blur-md bg-white/20 border-b border-white/40 sticky top-0 z-30 flex items-center justify-center px-6">
        <Content latestArticle={latestArticle} />
      </div>
    </>
  );
};

export default Header;
