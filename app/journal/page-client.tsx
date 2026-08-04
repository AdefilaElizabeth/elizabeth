"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, Clock, ArrowUpRight } from "lucide-react";
import { useState, useMemo } from "react";

const categories = [
  "All Categories",
  "Brand Stories",
  "LinkedIn Posts",
  "Founder Bios",
  "Website Copy",
  "Email Campaigns",
  "Newsletters",
  "Case Studies",
  "Long-form Articles",
];

const articles = [
  {
    title: "The Death of Corporate Speak: Why Founders Must Speak Like Humans",
    category: "Long-form Articles",
    topic: "Storytelling",
    readTime: "6 Min Read",
    date: "July 12, 2026",
    summary: "Why traditional corporate announcements fail to register in the modern attention economy, and how to calibrate an authentic voice.",
    content: "If your brand sounds like it was written by a committee of legal compliance officers, you've already lost. We examine why risk-averse copywriting is the fastest path to market obscurity."
  },
  {
    title: "How to Architect a LinkedIn Personal Brand (Without Looking Ridiculous)",
    category: "LinkedIn Posts",
    topic: "LinkedIn",
    readTime: "4 Min Read",
    date: "June 28, 2026",
    summary: "A practical guide to avoiding cringeworthy 'broetry' while establishing undeniable authority in your industry niche.",
    content: "The internet does not need another generic hustle post. True thought leadership is built on technical depth, contrarian views, and verified business insights."
  },
  {
    title: "Rewriting Aether AI: The Anatomy of a Series B Website Pivot",
    category: "Case Studies",
    topic: "Brand Strategy",
    readTime: "8 Min Read",
    date: "June 15, 2026",
    summary: "A step-by-step breakdown of how shifting copy from features to risk containment reduced sales cycle friction.",
    content: "A detailed breakdown showing how simple narrative repositioning can align developer value with buyer security requirements."
  },
  {
    title: "The Bi-Weekly Memo: Why We Reject the Attention Economics Model",
    category: "Newsletters",
    topic: "Content Marketing",
    readTime: "3 Min Read",
    date: "May 30, 2026",
    summary: "Why optimized, search-engine-first content is boring your highest-value buyers, and why editorial depth is your competitive edge.",
    content: "Writing for algorithms guarantees average results. To capture the attention of executive buyers, write for their intelligence, not their search keywords."
  },
  {
    title: "Founder Biography Architecture: A Framework for Tech Partners",
    category: "Founder Bios",
    topic: "Thought Leadership",
    readTime: "5 Min Read",
    date: "May 14, 2026",
    summary: "How to write a professional biography that attracts capital, commands respect, and highlights your unique vision.",
    content: "Your bio is not a resume. It is a narrative document illustrating your path, your ethos, and the problems you are uniquely equipped to solve."
  },
  {
    title: "The Art of the Editorial Narrative: Lessons from Aesop and Apple",
    category: "Brand Stories",
    topic: "Visibility",
    readTime: "7 Min Read",
    date: "April 20, 2026",
    summary: "Analyzing why the world's most premium brands rely on constraint, physical space, and emotional storytelling.",
    content: "Luxury is built on restraint. We analyze how Aesop and Apple use whitespace and verbal brevity to command premiums."
  }
];

export default function Journal() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All Categories" ||
        article.category === selectedCategory;
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.topic.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="py-24 md:py-32 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                Journal & Essays
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-[#111111] mt-6 mb-8 leading-tight">
                Insights on narrative authority & brand systems.
              </h1>
              <p className="text-lg md:text-xl text-[#5F6368] font-sans font-light leading-relaxed">
                A collection of tactical ideas, client case studies, and long-form essays regarding how high-value brands communicate.
              </p>
            </div>
          </div>
        </section>

        {/* SEARCH AND FILTERS */}
        <section className="py-8 bg-[#FCFBF8] border-t border-b border-[#EBEAE5] font-sans">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
              
              {/* Category selector */}
              <div className="flex flex-wrap gap-2 md:gap-3 w-full md:w-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-[10px] uppercase tracking-widest px-3.5 py-1.5 border transition-all duration-300 font-medium ${
                      selectedCategory === cat
                        ? "bg-[#111111] text-[#FCFBF8] border-[#111111]"
                        : "bg-transparent text-[#5F6368] border-[#EBEAE5] hover:border-[#111111] hover:text-[#111111]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search bar */}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border border-[#EBEAE5] text-xs uppercase tracking-widest px-10 py-3 text-[#111111] placeholder-[#5F6368]/60 focus:outline-none focus:border-[#C46B48]"
                />
                <Search className="size-4 absolute left-3 top-3.5 text-[#5F6368]" />
              </div>

            </div>
          </div>
        </section>

        {/* MAGAZINE GRID */}
        <section className="py-16 md:py-24 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                {filteredArticles.map((article, idx) => (
                  <article
                    key={article.title}
                    className="border-b border-[#EBEAE5] pb-8 flex flex-col justify-between group hover:border-[#C46B48] transition-colors duration-300"
                  >
                    <div>
                      <div className="flex justify-between items-center gap-4 text-[9px] uppercase tracking-widest text-[#C8A45C] font-semibold mb-4">
                        <span>{article.category}</span>
                        <span className="flex items-center gap-1 text-[#5F6368]">
                          <Clock className="size-3" /> {article.readTime}
                        </span>
                      </div>
                      
                      <h2 className="font-serif text-2xl text-[#111111] leading-snug group-hover:text-[#C46B48] transition-colors duration-300">
                        {article.title}
                      </h2>
                      
                      <p className="text-xs text-[#5F6368] font-sans font-light leading-relaxed mt-4">
                        {article.summary}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-8 pt-4 border-t border-[#FCFBF8] font-sans">
                      <span className="text-[10px] text-[#5F6368]">{article.date}</span>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest font-semibold text-[#111111] group-hover:text-[#C46B48] transition-colors">
                        Read essay <ArrowUpRight className="size-3" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 font-sans">
                <p className="text-sm text-[#5F6368]">No articles found matching the selected parameters.</p>
              </div>
            )}
          </div>
        </section>

        {/* NEWSLETTER SUBSCRIBE */}
        <section className="py-24 bg-[#F5F4F0] border-t border-[#EBEAE5]">
          <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center flex flex-col items-center gap-6">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
              The Weekly Architecture
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#111111] leading-snug">
              Get the tactical essays read by 18,000+ brand strategy professionals.
            </h2>
            <p className="text-xs text-[#5F6368] font-sans max-w-md leading-relaxed">
              Every fortnight, I publish a single, value-packed breakdown of executive positioning, narrative design, and organic trust structures. Zero spam.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row w-full gap-2 mt-4 font-sans"
            >
              <input
                type="email"
                placeholder="Enter your professional email"
                required
                className="flex-1 bg-[#FCFBF8] border border-[#EBEAE5] text-xs uppercase tracking-widest px-6 py-4 text-[#111111] placeholder-[#5F6368]/60 focus:outline-none focus:border-[#C46B48]"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 font-medium whitespace-nowrap"
              >
                Join the List
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
