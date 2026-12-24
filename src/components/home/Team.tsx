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
    summary: "My dream is to plant seeds of hope today that will create lasting opportunities for tomorrow.",
    story: [
      "My name is Faustin Nkundabantu. Founder of imbuto of hope international. Iwas born in vyura, katanga in the Democratic  Republic of Congo (DRC), into a family of eleven children.",
      "I completed my primary and secondary education and later continued my studies at university, where i studied Rural development. I also hold a Diploma in counseling and Leadership, which has strengthened my understanding of community development, leadership, and supporting vulnerable people.",
      "My life journey has not been easy.Due to war in my home country, i was forced to flee my birthplace. During this difficult journey , I experienced life in the bush before moving to kalemiemie, uvira and later plaine. Eventually, I because a refugee in kenya,where i spo\\ent eight years.",
      "Living as a refugee helped me understand the struggles of vulnerable families, especially orphaned and basic needs.During my time in kenya, i began helping orphaned children by buying school supplies and encouraging them to continue their education. This small beginning became the foundation of a bigger vision; giving hope and creating opportunities for people in need,",
      "In 2024, I moved in canada, but my passion for helping vulnerable communities remained strong.",
      "Today I am the founder of Imbuto of hope international, an organization established with a vision of supporting orphaned children, widows, vulnerable women, people with disabilities, and disadvantaged communities.",
      "My dream is to plant seeds of hope today that will create lasting opportunities for tomorrow.",
      "I believe that even a small act of kindness can change someone's life.Together, we can build a future where everyone has hope, dignity and opportunity to succeed.",
    ],
    closing: "Planting seeds of hope today to create lasting opportunities for tomorrow.",
  },
  {
    name: "Nelly Muhorakeye",
    role: "Secretary General",
    photo: TeamMember,
    summary: "I believe that no child should be deprived of an education or the opportunity to build a better future because of circumstances beyond their control.",
    story: [
      "I am originally from the Democratic Republic of Congo but was born in Burundi, where my family lived as urban refugees. I am based in Canada, with an academic background in Public Relations and Communication.",
      "Coming from a community that continues to face ethnic persecution and displacement, I have a personal connection to the work of Imbuto of Hope International.",
      "I believe that no child should be deprived of an education or the opportunity to build a better future because of circumstances beyond their control. Being part of this organization is one of the ways I choose to give back and serve others.",
    ],
  },
  {
    name: "Nathanael Mugenza",
    role: "Treasurer",
    photo: TeamMember2,
    summary: "My desire is to be a voice of hope for those who feel forgotten, a helping hand to those in need, and a source of encouragement to those who have lost hope.",
    story: [
      "was born in the Democratic Republic of Congo. Due to civil war and insecurity in my homeland, my family and I were forced to flee to neighbouring Burundi in search of safety. We eventually found refuge in a refugee camp, where life was marked by hardship, uncertainty, and the daily struggle to survive.",
      "My journey took a heartbreaking turn in 2004 when I lost my parents and brother during the Gatumba massacre in Burundi. It was a devastating experience that left deep wounds in my life. Losing the people I loved most was a pain that words cannot fully express.",
      "Yet, through every hardship, I held on to my faith in God. There were moments when life seemed overwhelming, but God's grace, strength, and faithfulness gave me the courage to keep moving forward. My faith became an anchor in difficult times and reminded me that even when life takes unexpected turns, there is still hope and purpose.",
      "Eventually, I was blessed with the opportunity to immigrate to Canada. I am deeply grateful to this beautiful country for opening its doors and giving me an opportunity to rebuild my life, pursue new dreams, and embrace a future filled with possibilities. Canada has given me a new beginning, and I do not take that opportunity for granted.",
      "Having experienced displacement, loss, and the struggles of refugee life, I developed a deep passion for helping others who find themselves in similar circumstances. This passion led me to establish Imbuto of Hope, an organization committed to restoring hope, supporting refugees, empowering vulnerable individuals, and helping families facing difficult circumstances.",
      "My desire is to be a voice of hope for those who feel forgotten, a helping hand to those in need, and a source of encouragement to those who have lost hope.",
      "I believe that our past does not have to determine our future. Our greatest struggles can become opportunities to serve others and make a lasting difference.",
      "Today, I see my life not simply as a story of survival, but as a testimony of God's grace, the power of faith, and the beauty of giving hope to others.",
      "My mission is simple: Because I have experienced hardship, I want to help others find hope. Because someone gave me an opportunity, I want to create opportunities for others. And because God never allowed my story to end in despair, I want to be part of bringing hope to those who need it most.",
    ],
  },
  {
    name: "Eritier Mugisha",
    role: "",
    photo: eritierPortrait.url,
    summary: "My name is Eritier Mugisha and am 21 years old doing a bachelor’s degree in Software Engineering.",
    story: [
      "My name is Eritier Mugisha and am 21 years old doing a bachelor’s degree in Software Engineering. I grew up in Kyaka II refugee camp, and my experience there has helped me understand the challenges many children face in getting education. This is why I feel passionate about helping children in refugee communities by providing school materials and encouragement to continue with their studies. In the future, I hope to use what I learn in technology to create more opportunities for children to access education. My dream is to help children from the same backgrounds like mine believe in themselves and achieve their goals.",
      "My interests also include participating in football and other games, which I enjoyed while growing up. Through sports, I have developed an interest in youth sports leadership, where I value bringing young people together, encouraging teamwork, promoting discipline, and helping others develop their talents. I believe sports can play an important role in building confidence, leadership skills, unity, and positive relationships among young people.",
      "I want to succeed in life but also make a difference in the lives of others.",
    ],
  },
  {
    name: "Yves Ndatinda Nzabinesha",
    role: "",
    photo: yvesPortrait.url,
    summary: "Through Imbuto of Hope International, he hopes to plant seeds of hope today that create lasting opportunities for tomorrow.",
    story: [
      "Yves Ndatinda Nzabinesha (Nzobi) of Imbuto of Hope International, an organization dedicated to supporting orphans, widows, vulnerable women, children, and disadvantaged communities.",
      "He was born in Byura, Katanga, Democratic Republic of Congo, into a family of eleven children.",
      "He completed his primary in DRC.",
      "He also holds a Diploma in Electrical Engineering.",
      "Due to war Yves was forced to leave his home Country.",
      "He lived in a refugee camp in Uganda for four years and moved in refugee comp in Kenya for five years. During this difficult journey, he witnessed many challenges faced by vulnerable families and children.",
      "His passion for helping others began with supporting orphaned children by providing school supplies and encouraging them to continue their education.",
      "After moving to USA Yves continued pursuing his vision of bringing hope and creating opportunities for vulnerable people.",
      "Through Imbuto of Hope International, he hopes to plant seeds of hope today that create lasting opportunities for tomorrow.",
    ],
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
        {teamMembers.map(({ name, role, photo, summary, story, closing }, index) => (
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
                  {summary}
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
                      <div className="space-y-5 text-base leading-8 text-foreground">
                        {story.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {closing && (
                          <p className="border-l-2 border-accent pl-4 font-semibold">
                            <strong>Closing statement:</strong> {closing}
                          </p>
                        )}
                      </div>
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
