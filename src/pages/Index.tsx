import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import AnimatedSection from "@/components/AnimatedSection";
import Layout from "@/components/Layout";
import { Code, Cloud, Shield, Users, ArrowRight, CheckCircle, Zap, Globe, HeadphonesIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  { icon: Code, title: "Web & App Development", desc: "Custom web applications, mobile apps, and digital platforms built with modern technologies." },
  { icon: Cloud, title: "Cloud & Infrastructure", desc: "Scalable cloud solutions, migration services, and infrastructure management." },
  { icon: Shield, title: "Cybersecurity", desc: "Comprehensive security assessments, threat monitoring, and compliance solutions." },
  { icon: Users, title: "IT Consulting", desc: "Strategic technology consulting to align IT with your business objectives." },
];

const stats = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 80, suffix: "+", label: "Clients Served" },
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

const whyUs = [
  { icon: Zap, title: "Agile Delivery", desc: "Fast iteration cycles with transparent communication." },
  { icon: Globe, title: "Global Standards", desc: "International best practices with local expertise." },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Round-the-clock support for critical systems." },
  { icon: CheckCircle, title: "Proven Track Record", desc: "Trusted by enterprises across diverse industries." },
];

const testimonials = [
  { name: "Yacine Zelmat", role: "CTO, High Cloud SAS", quote: "m2k Ventures transformed our legacy systems into a modern cloud-native architecture. Outstanding work." },
  { name: "Debbie Kovesdy", role: "CEO, SKY Services SAS", quote: "Their cybersecurity team identified vulnerabilities we didn't know existed. Highly recommended." },
  { name: "Anand Patel", role: "CEO, YH Solutions", quote: "The web application they built handles millions of transactions seamlessly. Exceptional quality." },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 2000;
          const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="font-display text-4xl md:text-5xl font-bold text-primary">
      {count}{suffix}
    </div>
  );
}

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              IT Services & Consulting
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
              Empowering Businesses{" "}
              <span className="text-gradient">Through Technology</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
              We deliver cutting-edge IT solutions that drive growth, enhance security, and accelerate digital transformation for enterprises worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link to="/services">Explore Services <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-secondary/30">
        <div className="container">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">What We Do</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">End-to-end technology solutions tailored to your business needs.</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.1}>
                <Card className="group h-full hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <s.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 0.1}>
                <AnimatedCounter value={s.value} suffix={s.suffix} />
                <p className="mt-2 text-sm text-muted-foreground font-medium">{s.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-secondary/30">
        <div className="container">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Why Choose m2k Ventures</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We combine technical excellence with business acumen.</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w, i) => (
              <AnimatedSection key={w.title} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <w.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold mb-2">{w.title}</h3>
                  <p className="text-sm text-muted-foreground">{w.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-muted-foreground">What our clients say about working with us.</p>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto px-12">
            <Carousel opts={{ loop: true }}>
              <CarouselContent>
                {testimonials.map((t) => (
                  <CarouselItem key={t.name}>
                    <Card className="border-0 shadow-none bg-transparent">
                      <CardContent className="text-center py-8 px-6">
                        <p className="text-lg md:text-xl italic text-foreground leading-relaxed mb-6">"{t.quote}"</p>
                        <p className="font-display font-semibold">{t.name}</p>
                        <p className="text-sm text-muted-foreground">{t.role}</p>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Let's Build Together</h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Ready to take your business to the next level? Let's discuss how we can help.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
              <Link to="/contact">Start a Conversation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
