import { styles } from "@/data/styles";
import StyleCard from "@/components/StyleCard";

const categories = ["Design Systems", "Visual Paradigms", "Modern CSS"] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* Header */}
      <header className="py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Frontend Design Gallery
          </h1>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Browse modern design styles and get AI prompts to generate them
          </p>
        </div>
      </header>

      {/* Category Sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {categories.map((category) => {
          const categoryStyles = styles.filter(
            (s) => s.category === category,
          );

          return (
            <section key={category} className="mt-16 first:mt-0">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {category}
              </h2>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryStyles.map((style) => (
                  <StyleCard key={style.id} style={style} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-400 dark:text-gray-500">
        Built for quick reference
      </footer>
    </div>
  );
}
