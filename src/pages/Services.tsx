import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Code, Cloud, Shield, Users, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web & App Development",
    overview: "We craft high-performance web and mobile applications tailored to your business requirements, using the latest frameworks and best practices.",
    offerings: ["Custom Web Applications", "Mobile App Development (iOS & Android)", "E-Commerce Platforms", "API Development & Integration", "UI/UX Design"],
    technologies: ["React", "Node.js", "TypeScript", "Flutter", "PostgreSQL", "AWS"],
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    overview: "Leverage the power of cloud computing with our end-to-end cloud services — from migration and architecture design to ongoing management and optimization.",
    offerings: ["Cloud Migration & Strategy", "Infrastructure as Code (IaC)", "DevOps & CI/CD Pipelines", "Multi-Cloud Management", "Performance Monitoring"],
    technologies: ["AWS", "Azure", "Google Cloud", "Terraform", "Docker", "Kubernetes"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    overview: "Protect your digital assets with our comprehensive security solutions. We identify vulnerabilities, implement robust defenses, and ensure regulatory compliance.",
    offerings: ["Security Audits & Assessments", "Penetration Testing", "Threat Monitoring & Response", "Compliance & Governance (GDPR, SOC2)", "Security Awareness Training"],
    technologies: ["SIEM Tools", "Endpoint Protection", "Zero Trust Architecture", "Identity Management", "Encryption"],
  },
  {
    icon: Users,
    title: "IT Consulting & Support",
    overview: "Align technology with your business goals. Our experts provide strategic guidance, technology roadmaps, and ongoing support to maximize your IT investments.",
    offerings: ["IT Strategy & Roadmapping", "Digital Transformation Consulting", "Technology Stack Assessment", "Vendor Evaluation & Selection", "24/7 Technical Support"],
    technologies: ["ITIL Framework", "Agile Methodology", "Business Intelligence", "ERP Systems", "Data Analytics"],
  },
];

const Services = () => (
  <Layout>
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="container relative z-10">
        <AnimatedSection className="max-w-3xl mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">Our Services</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Comprehensive <span className="text-gradient">IT Solutions</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From development to security, we provide end-to-end technology services to help your business thrive in the digital age.
          </p>
        </AnimatedSection>

        <div className="space-y-16">
          {services.map((s, i) => (
            <AnimatedSection key={s.title} delay={0.1}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-8 md:p-10">
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-1/2">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <s.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h2 className="font-display text-2xl font-bold mb-4">{s.title}</h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">{s.overview}</p>
                      <Button asChild className="rounded-full">
                        <Link to="/contact">Get a Quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                    </div>
                    <div className="lg:w-1/2 grid sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground mb-3">Key Offerings</h4>
                        <ul className="space-y-2">
                          {s.offerings.map((o) => (
                            <li key={o} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                              {o}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground mb-3">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {s.technologies.map((t) => (
                            <span key={t} className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-secondary-foreground">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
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

export default Services;
