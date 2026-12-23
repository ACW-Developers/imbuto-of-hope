import { motion } from "framer-motion";
import { ArrowUpRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import nkundaFaustin from "@/assets/team/nkunda-faustin.jpeg";
import TeamMember from "@/assets/team/Team1.jpeg";
import TeamMember2 from "@/assets/team/Team2.jpeg";
import eritierPortrait from "@/assets/team/eritier-mugisha.jpg.asset.json";
import yvesPortrait from "@/assets/team/yves-ndatinda.jpg.asset.json";

const teamMembers = [
  {
    name: "Faustin Nkundabantu",
    role: "Founder",
    photo: nkundaFaustin,
    bio: "Provides leadership and direction for Imbuto of Hope International, guiding our commitment to children and communities across East and Central Africa.",
  },
  {
    name: "Nelly Muhorakeye",
    role: "Secretary General",
    photo: TeamMember,
    bio: "Coordinates organizational activities and communication, ensuring effective collaboration and smooth implementation of our mission.",
  },
  {
    name: "Nathanael Mugenza",
    role: "Treasurer",
    photo: TeamMember2,
    bio: "Manages the financial resources of Imbuto of Hope International, ensuring transparency and accountability in all fiscal matters.",
  },
  {
    name: "Eritier Mugisha",
    role: "",
    photo: eritierPortrait.url,
    bio: "",
  },
  {
    name: "Yves Ndatinda Nzabinesha",
    role: "",
    photo: yvesPortrait.url,
    bio: "",
  },
];

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

export const Team = () => (
  <section
    className="bg-background py-20 sm:py-24 lg:py-28"
    aria-labelledby="team-title"
  >
    <div className="container-page">
      <motion.div {...reveal} className="mx-auto max-w-3xl text-center">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
          <Users className="h-4 w-4" aria-hidden="true" /> Our Team
        </p>
        <h2 id="team-title" className="text-title mt-5 text-foreground">
          The people behind the promise
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Lasting change begins with accountable people. Our leadership team
          guides every program with care, integrity, and a shared commitment to
          serve.
        </p>
      </motion.div>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {teamMembers.map(({ name, role, photo, bio }, index) => (
          <motion.li
            key={`${name}-${index}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`group flex min-w-0 overflow-hidden rounded-md border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-medium lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""}`}
          >
            <div className="flex w-full flex-col">
              <div className="relative aspect-[5/5] overflow-hidden bg-muted">
                  <img
                    src={photo}
                    alt={name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="text-lg font-bold text-foreground">{name}</h3>
                {role && <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  {role}
                </p>}
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {bio || "Full biography coming soon."}
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="mt-6 w-full" aria-label={`Read Full Story of ${name}`}>
                      Read Full Story <ArrowUpRight aria-hidden="true" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-md p-0">
                    <DialogHeader className="shrink-0 border-b border-border p-6 pr-12 text-left">
                      <DialogTitle className="text-2xl leading-tight">{name}</DialogTitle>
                      <DialogDescription>{role ? `${role} · ` : ""}Imbuto of Hope International</DialogDescription>
                    </DialogHeader>
                    <div role="region" aria-label={`${name}'s story`} tabIndex={0} className="min-h-0 overflow-y-auto overscroll-contain p-6">
                      <img src={photo} alt={name} className="mx-auto mb-6 h-64 w-full max-w-xs rounded-md object-cover object-top" decoding="async" />
                      {bio && <p className="mb-5 text-base leading-8 text-foreground">{bio}</p>}
                      <p className="text-sm leading-relaxed text-muted-foreground">The full biography will be available once the original leadership stories have been provided.</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);
