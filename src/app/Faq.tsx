import { FunctionComponent } from "react";

interface iFaqEntry {
  summary: string;
  content: string;
}
interface iFaqProps {
  entries: iFaqEntry[];
  title: string;
  subtitle: string;
}

const Faq: FunctionComponent<iFaqProps> = ({ entries, title, subtitle }) => {
  return (
    <div className="px-6 w-full mt-12 mb-16">
      <div className="max-w-screen-lg mx-auto w-full flex-col md:flex-row 2xl:max-w-screen-xl flex gap-4 md:gap-8">
        <div className="flex text-center md:text-left flex-col gap-2 flex-2 max-w-screen-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-navy">{title}</h2>
          <p className="text-sm font-medium text-navy/80">{subtitle}</p>
        </div>
        <div className="flex flex-col gap-2 flex-3">
          {entries.map((entry, index) => {
            return (
              <details
                key={`faq-${index}`}
                className="px-4 py-2 cursor-pointer bg-slate-50 rounded-lg"
              >
                <summary className="font-[500] font-sans text-md text-navy">
                  {entry.summary}
                </summary>
                <div className="text-sm font-medium text-navy/80 pt-2">
                  {entry.content}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Faq;
