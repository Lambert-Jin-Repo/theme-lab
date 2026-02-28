import { styles } from "@/data/styles";
import StyleCard from "@/components/StyleCard";
import Navbar from "@/components/Navbar";
import FloatingPromptButton from "@/components/FloatingPromptButton";

const categories = [
  "Design Systems",
  "Visual Paradigms",
  "Modern CSS",
] as const;

export default function Home() {
  return (
    <div className="page-wrapper">
      <Navbar />

      <header className="page-header">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="page-title">
            Frontend <span className="accent">Design</span> Gallery
          </h1>
          <p className="page-subtitle">
            Explore modern design systems, visual paradigms, and CSS features.
            Switch themes from the nav to see each style in action.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {categories.map((category) => {
          const items = styles.filter((s) => s.category === category);
          return (
            <section key={category} className="mt-14 first:mt-0">
              <h2 className="section-heading">{category}</h2>
              <div className="card-grid">
                {items.map((style) => (
                  <StyleCard key={style.id} style={style} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <footer className="page-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          Built for quick reference — switch themes to preview each design style
        </div>
      </footer>

      <FloatingPromptButton />
    </div>
  );
}
