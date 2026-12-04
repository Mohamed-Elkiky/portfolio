import Container from "@/components/Container";
import Hero from "@/components/Hero";

const sections = [
  { id: "projects", title: "Projects" },
  { id: "about", title: "About" },
  { id: "contact", title: "Contact" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Container className="pb-24">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="min-h-[80vh] pt-24">
            <h2 className="font-display text-3xl font-bold">{section.title}</h2>
          </section>
        ))}
      </Container>
    </>
  );
}
