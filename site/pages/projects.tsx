import type { ReactNode } from "react";
import { Base } from "../components/Base";

const Project = ({
  title,
  url,
  children,
}: {
  title: string;
  url: string;
  children: ReactNode;
}) => (
  <section>
    <h2 className="mb-2 text-xl font-semibold text-stone-900 dark:text-stone-100">
      <a href={url} className="hover:text-sky-700 dark:hover:text-sky-400">
        {title}
      </a>
    </h2>
    <div className="leading-relaxed [&_a]:text-sky-700 [&_a]:underline dark:[&_a]:text-sky-400">
      {children}
    </div>
  </section>
);

export const Projects = () => (
  <Base url="/projects/" title="Projects">
    <div className="space-y-10">
      <Project
        url="https://github.com/lukewiwa/privatise"
        title="Privatise Browser Extension"
      >
        <p>
          A browser extension that does exactly one thing, adds an item to the
          context menu that will open the current tab in a new private window. I
          use this to get around soft paywalls. Available at the{" "}
          <a href="https://microsoftedge.microsoft.com/addons/detail/privatise/kfconhabclnbnnjaapmdhnacnlonhgkl">
            Edge Extension Store
          </a>{" "}
          and the{" "}
          <a href="https://chrome.google.com/webstore/detail/privatise/hpiaebncpllkfbejofkbacblnnldcbgk">
            Chrome Extension Store
          </a>
          .
        </p>
      </Project>
      <Project url="https://judgeofcharacter.xyz" title="Judge of Character">
        <p>
          A web game using client side tesseract and notepad libraries. It's
          frustratingly fun.
        </p>
      </Project>
      <Project url="/projects/code-of-points/" title="Code of Points">
        <p>
          I wanted a machine readable code of points so I created a scraper with
          python and pulled out the relevant information. The most up to date
          version is available on github. Feel free to find any faults and send
          pull requests, due to the fickle nature of pdf scraping and my lack of
          experience coding there are bound to be errors.
        </p>
      </Project>
      <Project url="/projects/twitter-bot/" title="Twitter Bot">
        <p>
          I created a code of points gibberish bot using markov chains. The
          source code is quite simple and available on github.
        </p>
      </Project>
    </div>
  </Base>
);

export const TwitterBot = () => (
  <Base url="/projects/twitter-bot/" title="Twitter Bot">
    <a
      className="twitter-timeline"
      href="https://twitter.com/newcodeofpoints?ref_src=twsrc%5Etfw"
    >
      Tweets by newcodeofpoints
    </a>
    <script async src="https://platform.twitter.com/widgets.js" charSet="utf-8" />
  </Base>
);
