import { Container } from "@/components/ui/Container";

const standards = [
  {
    title: "One clear job",
    text: "Every formula exists to do one thing well, so you know why it is on your shelf.",
  },
  {
    title: "The whole list",
    text: "Key ingredients up front and the full ingredient list on the same page.",
  },
  {
    title: "Honest directions",
    text: "How much, when, and what goes on next, written the way you would explain it to a friend.",
  },
  {
    title: "Skin types stated",
    text: "Each product says who it is designed for, so you can skip what is not meant for you.",
  },
];

/** Four standards in a row of soft cards. */
export function Standards() {
  return (
    <section aria-labelledby="standards-heading" className="section-y">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 id="standards-heading" className="display-lg max-w-[16ch]">
            Made for people who read the label<span className="dot">.</span>
          </h2>
          <p className="text-muted">Four things every product page gives you.</p>
        </div>
        <ol className="reveal mt-10 grid gap-cards sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((item) => (
            <li key={item.title} className="rounded-panel bg-paper p-7 lg:p-8">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
