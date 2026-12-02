import Container from "@/components/Container";

const sections = [
  { id: "projects", title: "Projects" },
  { id: "about", title: "About" },
  { id: "contact", title: "Contact" },
];

export default function Home() {
  const broken: number = "not a number";
  return (
    <Container className="py-24">
      <h1 className="font-display text-5xl font-bold">Mohamed Elkiky</h1>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="min-h-[80vh] pt-24">
          <h2 className="font-display text-3xl font-bold">{section.title}</h2>
        </section>
      ))}
    </Container>
  );
}
