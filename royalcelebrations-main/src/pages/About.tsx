import { motion } from "framer-motion";
import { Award, Heart, Users, Star, Calendar, CheckCircle } from "lucide-react";
import { BRAND } from "@/lib/config";

const milestones = [
  { year: "2012", title: "The Beginning", description: "Founded with a vision to redefine celebration experiences in Hyderabad" },
  { year: "2015", title: "First Expansion", description: "Added our signature Emerald Gardens Lawn and Sapphire Hall" },
  { year: "2018", title: "500th Wedding", description: "Celebrated hosting our 500th wedding with the community" },
  { year: "2020", title: "Premium Upgrade", description: "Complete renovation with world-class amenities and modern tech" },
  { year: "2023", title: "Award Winning", description: "Recognized as Top 10 Wedding Venues in South India" },
  { year: "2024", title: "New Heights", description: "Launched Skyline Terrace and Azure Poolside venues" },
];

const values = [
  {
    icon: Heart,
    title: "Passion for Perfection",
    description: "Every celebration is treated as if it were our own. We obsess over every detail to ensure your day is flawless."
  },
  {
    icon: Users,
    title: "Family First",
    description: "We're more than vendors—we become part of your celebration. Our team treats every family with warmth and care."
  },
  {
    icon: Star,
    title: "Uncompromising Quality",
    description: "From our venues to our services, we never settle for anything less than exceptional."
  },
  {
    icon: Award,
    title: "Legacy of Trust",
    description: "Over 500 families have trusted us with their most precious moments. Their stories are our greatest achievement."
  },
];

const About = () => {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-20 bg-card border-b border-border">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mt-3">
              Where Dreams Come to Life
            </h1>
            <p className="text-xl text-muted-foreground mt-6 leading-relaxed">
              For over a decade, Royal Celebrations has been the canvas where families
              paint their most cherished memories. We don't just host events—we craft
              experiences that become part of your family's legacy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: `${BRAND.eventsHosted}+`, label: "Weddings Hosted" },
              { value: `${BRAND.yearsExperience}+`, label: "Years of Excellence" },
              { value: `${BRAND.googleRating}★`, label: "Google Rating" },
              { value: "50+", label: "Expert Team Members" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                Our Promise
              </span>
              <h2 className="text-4xl font-display font-bold text-foreground mt-3 mb-6">
                Excellence in Every Detail
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Royal Celebrations, we understand that your wedding or special event
                is more than just a gathering—it's a milestone that marks a new chapter
                in your life. That's why we pour our hearts into ensuring every aspect
                of your celebration is nothing short of extraordinary.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From the moment you step into our venues to the final farewell, our
                dedicated team works tirelessly behind the scenes, orchestrating every
                detail with precision and care. Your vision becomes our mission.
              </p>
              <div className="space-y-4">
                {[
                  "Personalized planning with dedicated event managers",
                  "Premium venues maintained to the highest standards",
                  "Curated vendor network for seamless execution",
                  "24/7 support leading up to and during your event",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="premium-card p-6 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-foreground font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-xs">{value.description}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Our Journey
            </span>
            <h2 className="text-4xl font-display font-bold text-foreground mt-3">
              Milestones Along the Way
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 pb-12 last:pb-0 border-l-2 border-border last:border-l-primary"
              >
                <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-primary" />
                <div className="mb-1 flex items-center gap-4">
                  <span className="text-primary font-display font-bold text-xl">
                    {milestone.year}
                  </span>
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                </div>
                <h3 className="text-foreground font-semibold text-lg mb-1">
                  {milestone.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {milestone.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Highlight */}
      <section className="py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center"
          >
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">
              Meet the People Behind the Magic
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our team of 50+ professionals—event managers, chefs, decorators, and
              hospitality experts—work as one family to make your celebration
              extraordinary.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-primary">15+</div>
                <div className="text-sm">Event Managers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-primary">20+</div>
                <div className="text-sm">Culinary Experts</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-primary">10+</div>
                <div className="text-sm">Décor Specialists</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-primary">5+</div>
                <div className="text-sm">Tech & AV Crew</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
