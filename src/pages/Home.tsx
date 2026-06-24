import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import { ArticleCard } from "../components/ArticleCard";
import "./Home.css";

export function Home() {
  const featured = articles.slice(0, 4);

  return (
    <div className="home">
      <section className="home__hero">
        <p className="home__eyebrow">For women managing type 2 diabetes through perimenopause</p>
        <h1 className="home__heading">
          When your numbers stop making sense, you're not imagining it.
        </h1>
        <div className="home__rule" />
        <p className="home__lede">
          Most diabetes apps don't mention perimenopause. Most menopause sites don't mention
          insulin. This is the overlap — written by people who've managed type 2 diabetes for
          years and are now figuring out what changed, together with guidance on what's
          worth flagging to your doctor.
        </p>
      </section>

      <section className="home__featured">
        <div className="home__featured-header">
          <h2>Start here</h2>
          <Link to="/articles" className="home__featured-link">
            See all articles →
          </Link>
        </div>
        <div className="home__grid">
          {featured.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
