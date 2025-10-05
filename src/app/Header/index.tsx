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
      <div className="w-full backdrop-blur-sm sticky top-0 z-30 flex items-center justify-center px-6">
        <Content latestArticle={latestArticle} />
        <div
          style={{
            maskImage: `linear-gradient(to bottom, black 0%, transparent 70%)`,
            background: `linear-gradient(
              to bottom,
              white 0%,
              transparent 70%
            )`,
            backdropFilter: "blur(8px)",
            // background: "linear-gradient(black 30%, transparent)",
          }}
          className="left-0 right-0 top-0 h-40 absolute -z-10"
        />
      </div>
    </>
  );
};

export default Header;
