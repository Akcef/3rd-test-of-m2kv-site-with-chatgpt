import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Target, Eye, Heart, Lightbulb, Users, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "Pushing boundaries with emerging technologies." },
  { icon: Heart, title: "Integrity", desc: "Transparent and ethical in every engagement." },
  { icon: Users, title: "Collaboration", desc: "Partnering closely with clients for shared success." },
  { icon: Rocket, title: "Excellence", desc: "Delivering nothing short of the highest quality." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="container relative z-10">
        <AnimatedSection className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">About Us</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Building the Future, <span className="text-gradient">One Solution at a Time</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            m2k Ventures LLP is a technology-driven IT services company dedicated to helping businesses navigate digital transformation with confidence and clarity.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-20 bg-secondary/30">
      <div className="container grid md:grid-cols-2 gap-8">
        <AnimatedSection>
          <Card className="h-full">
            <CardContent className="p-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver innovative, scalable, and secure technology solutions that empower businesses to achieve operational excellence and sustainable growth.
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <Card className="h-full">
            <CardContent className="p-8">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted technology partner for enterprises worldwide, setting the benchmark for quality, innovation, and client satisfaction.
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>

    {/* Core Values */}
    <section className="py-24">
      <div className="container">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Core Values</h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <div className="text-center p-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
