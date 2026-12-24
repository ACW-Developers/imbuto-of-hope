
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Handshake,
  HeartHandshake,
  HeartPulse,
  PiggyBank,
  Shield,
  Sprout,
  Users,
  Laptop,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/PageHero";

const programs = [
  {
    icon: BookOpen,
    title: "Education Support for Orphans and Vulnerable Children",
    tagline: "Keeping children in school",
    description:
      "Supporting orphaned and vulnerable children with school fees, uniforms, books, school supplies, and other educational needs so they can remain in school and reach their potential.",
    image: "/assets/programs/education-support.webp",
    imageAlt: "A volunteer handing books to children during a community distribution",
    features: [
      "School fees",
      "Uniforms",
      "Books and school supplies",
      "Other educational needs",
    ],
  },
  {
  icon: HeartHandshake,
  title: "Women’s Empowerment and Survivor Support",
  tagline: "Empowering women and restoring dignity",
  description:
    "Empowering widows and vulnerable women through entrepreneurship, vocational training, and financial literacy, while supporting survivors of sexual and gender-based violence through psychosocial, health, educational, and socio-economic assistance.",
  image: "/assets/programs/women-enterprise.webp",
  imageAlt: "A woman running a fashion business in Tanzania",
  features: [
    "Entrepreneurship and vocational training",
    "Financial literacy and business development",
    "Psychosocial and health support",
    "Educational assistance",
    "Social and economic empowerment",
  ],
},
  {
    icon: Users,
    title: "Youth Empowerment and Substance Abuse Prevention",
    tagline: "Pathways to a healthier future",
    description:
      "Supporting vulnerable youth, including young people affected by or at risk of substance abuse, with pathways toward recovery, reintegration, employment, and a healthier, more productive future.",
    image: "/assets/programs/youth-mentorship.webp",
    imageAlt: "Young people and volunteers organising educational materials together",
    features: [
      "Prevention education",
      "Mentorship",
      "Life skills",
      "Vocational training",
      "Psychosocial support",
    ],
  },
  {
    icon: PiggyBank,
    title: "Community Savings Groups and Health Access",
    tagline: "Resilience through mutual support",
    description:
      "Establishing and strengthening community savings groups (Ibimina) to promote saving, financial literacy, mutual support, and economic resilience, while helping vulnerable families connect with available healthcare and health-insurance opportunities.",
    image: "/assets/programs/community-mutual-support.webp",
    imageAlt: "Community members gathered together for mutual support",
    features: [
      "Savings groups (Ibimina)",
      "Financial literacy",
      "Mutual support",
      "Healthcare and insurance access",
    ],
  },
  {
    icon: Sprout,
    title: "Skills Development and Sustainable Livelihoods",
    tagline: "Skills that lead to income",
    description:
      "Providing vulnerable youth, women, and families with opportunities that can lead to sustainable income.",
    image: "/assets/programs/sustainable-livelihoods.webp",
    imageAlt: "Tailors working at sewing machines in Tengeru market, Tanzania",
    features: [
      "Vocational training",
      "Entrepreneurship skills",
      "Agricultural knowledge",
      "Mentorship",
    ],
  },
  {
    icon: Laptop,
    title: "Digital and Creative Skills Development",
    tagline: "Equipping people for the digital world",
    description:
      "Empowering vulnerable youth, women, and community members with practical digital and creative skills that open doors to employment, entrepreneurship, self-expression, and income-generating opportunities.",
    image: "/assets/programs/digital-skills.webp",
    imageAlt: "Students learning computer skills in Uganda",
    features: [
      "General computer skills",
      "Photography",
      "Video editing",
      "Event flyer and invitation design",
    ],
  },
  {
    icon: HeartPulse,
    title: "Employment Support Program",
    tagline: "Help in times of crisis",
    description:
      "Providing appropriate assistance to individuals and families experiencing severe vulnerability or crisis.",
    image: "/assets/programs/essential-support.webp",
    imageAlt: "A volunteer serving food to community members",
    features: [
      "Food and essential needs",
      "Education",
      "Healthcare",
      "Emergency situations",
    ],
  },
  {
    icon: Handshake,
    title: "Partnerships and Resource Mobilization",
    tagline: "Working together for lasting change",
    description:
      "Building partnerships to mobilize resources and implement sustainable programs that improve lives in Africa and beyond.",
    image: "/assets/programs/resource-mobilisation.webp",
    imageAlt: "Volunteers coordinating the distribution of educational supplies",
    features: [
      "Communities and governments",
      "Foundations and businesses",
      "Churches and donors",
      "Other organizations",
    ],
  },
];

const Programs = () => (
  <main className="min-h-screen bg-background">
    <PageHero
      eyebrow="What we do"
      title="Ten programs. One shared purpose."
      description="Connected programs that empower vulnerable children, women, youth, and families to overcome poverty and build sustainable futures."
      image="/assets/programs/community-programmes.webp"
      icon={BookOpen}
    />

    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-7xl space-y-20 md:space-y-28">
          {programs.map(
            (
              { icon: Icon, title, tagline, description, image, imageAlt, features },
              index,
            ) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55 }}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={index % 2 ? "lg:order-2" : ""}>
                  <div className="group overflow-hidden rounded-md bg-muted shadow-medium">
                    <img
                      src={image}
                      alt={imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover img-zoom"
                    />
                  </div>
                  {[1, 4, 5].includes(index) && (
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      Illustrative regional photograph · {index === 1 ? "Thukuk" : index === 4 ? "Fanny Schertzer" : "IICD"} · {" "}
                      <a href={index === 1 ? "https://commons.wikimedia.org/wiki/File:A_fashion_designer_working_in_her_office_in_Tanzania.jpg" : index === 4 ? "https://commons.wikimedia.org/wiki/File:Tailors_in_Tanzania.jpg" : "https://commons.wikimedia.org/wiki/File:Computers_for_Schools_Uganda_(5348564533).jpg"} target="_blank" rel="noopener noreferrer" className="underline">Source</a> · {" "}
                      <a href={index === 1 ? "https://creativecommons.org/licenses/by-sa/4.0/" : index === 4 ? "https://creativecommons.org/licenses/by-sa/3.0/" : "https://creativecommons.org/licenses/by/2.0/"} target="_blank" rel="noopener noreferrer" className="underline">{index === 1 ? "CC BY-SA 4.0" : index === 4 ? "CC BY-SA 3.0" : "CC BY 2.0"}</a> · Resized / WebP
                    </p>
                  )}
                </div>

                <div className={index % 2 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-secondary/10 text-secondary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                      Program {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-7 text-sm font-bold text-primary">
                    {tagline}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold leading-tight md:text-3xl">
                    {title}
                  </h2>

                  <p className="mt-5 text-lg leading-8 text-muted-foreground">
                    {description}
                  </p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button asChild variant="outline" className="mt-8">
                    <Link to="/donate">
                      Support this program <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </motion.article>
            ),
          )}
        </div>
      </div>
    </section>

    <section className="bg-primary py-20 text-primary-foreground">
      <div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Looking ahead
          </p>
          <h2 className="text-title mt-4">
            The next chapter extends hope further.
          </h2>
          <p className="mt-5 leading-7 text-primary-foreground/75">
            Our future includes deeper work across Kenya, Uganda, South Sudan,
            D.R. Congo, Rwanda and Burundi, expansion to DRC, a Child Development
            Centre, sustainable income projects, and skills training centres.
          </p>
        </div>

        <Button asChild variant="accent" size="lg">
          <Link to="/projects">
            Explore our vision <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  </main>
);

export default Programs;
