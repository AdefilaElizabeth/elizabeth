import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#FCFBF8] flex items-center justify-center">
        <section className="py-20 md:py-32 text-center px-6">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
            404
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-serif text-[#111111]">
            Page not found
          </h1>
          <p className="mt-6 text-lg text-[#5F6368] font-light max-w-md mx-auto leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-10 px-8 py-4 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 font-medium"
          >
            Back to Home
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
