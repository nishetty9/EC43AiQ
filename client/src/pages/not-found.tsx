import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground tech-grid px-6">
      <picture>
        <source srcSet="/logo.webp" type="image/webp" />
        <img src="/logo.png" alt="EC43AIQ" width={520} height={173} className="h-10 w-auto mb-12" />
      </picture>

      <p className="font-mono text-sm text-primary mb-4">ERROR 404</p>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 text-center">
        Page <span className="brand-gradient-text">not found</span>
      </h1>
      <p className="text-lg text-muted-foreground mb-10 text-center max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-sm px-5 py-3 rounded-md border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  );
}
