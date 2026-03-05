import { useState } from "react";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const categories = ["All", "Cloud", "Security", "Development", "Consulting"];

const posts = [
  { title: "5 Reasons to Migrate to the Cloud in 2025", category: "Cloud", date: "Feb 15, 2025", excerpt: "Cloud migration is no longer optional. Here's why your business should prioritize it this year.", readTime: "5 min" },
  { title: "Zero Trust Architecture: A Complete Guide", category: "Security", date: "Feb 10, 2025", excerpt: "Understand the principles of Zero Trust and how to implement it across your organization.", readTime: "8 min" },
  { title: "Building Scalable Apps with React & TypeScript", category: "Development", date: "Jan 28, 2025", excerpt: "Best practices for building enterprise-grade applications using modern frontend technologies.", readTime: "6 min" },
  { title: "The ROI of IT Consulting: What to Expect", category: "Consulting", date: "Jan 20, 2025", excerpt: "How strategic IT consulting translates into measurable business value and competitive advantage.", readTime: "4 min" },
  { title: "Kubernetes Best Practices for Production", category: "Cloud", date: "Jan 15, 2025", excerpt: "Essential patterns and practices for running Kubernetes clusters in production environments.", readTime: "7 min" },
  { title: "Top Cybersecurity Threats to Watch in 2025", category: "Security", date: "Jan 5, 2025", excerpt: "The threat landscape is evolving. Stay ahead with our breakdown of emerging security risks.", readTime: "6 min" },
];

const Blog = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="container relative z-10">
          <AnimatedSection className="max-w-3xl mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">Blog & Insights</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Latest <span className="text-gradient">Insights</span>
            </h1>
            <p className="text-lg text-muted-foreground">Stay informed with our latest articles on technology, security, and digital strategy.</p>
          </AnimatedSection>

          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((c) => (
              <Button
                key={c}
                variant={active === c ? "default" : "outline"}
                size="sm"
                className="rounded-full"
                onClick={() => setActive(c)}
              >
                {c}
              </Button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.05}>
                <Card className="h-full group hover:shadow-lg hover:border-primary/20 transition-all cursor-pointer">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{p.category}</span>
                      <span className="text-xs text-muted-foreground">{p.readTime} read</span>
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t">
                      <span className="text-xs text-muted-foreground">{p.date}</span>
                      <span className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
