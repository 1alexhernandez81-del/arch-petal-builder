import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";

const NotFound = () => {
  useSEO({ title: "Page not found | Arch & Petal Co.", description: "This page is not here.", noindex: true });

  return (
    <div className="min-h-screen bg-brand-warm-white">
      <Navbar />
      <main className="pt-44 pb-32 px-6 text-center">
        <h1 className="font-heading text-5xl text-brand-onyx mb-4">We could not find that page</h1>
        <p className="font-body text-base text-muted-foreground mb-8">It may have moved. The homepage is a good place to start.</p>
        <Button asChild size="lg">
          <Link to="/">Go to the homepage</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
