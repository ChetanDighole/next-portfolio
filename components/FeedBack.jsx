import FeedbackCard from "@/components/FeedBackCard";
import SectionHeading from "@/components/SectionHeading";

export default function FeedBack() {
  const feedbacks = [
    {
      name: "Sunil Singh",
      designation:
        "Senior Vice President at YES Bank - Business Digital & Technology Solutions Group",
      feedback:
        "I have worked with Chetan on our current onboarding project -Optimus. Chetan is a hands on software engineer with good knowledge of coding and troubleshooting. He understands client requirement quickly and is able to come up with good solutions. Good member to have in your development team. Wishing you the very best Chetan!!",
      link: "https://www.linkedin.com/in/chetandighole/",
    }
  ];

  return (
    <section id="feedback" className="section">
      <SectionHeading
        title="Proof in People"
        subtitle="When impact is reflected through other's words."
      />

      {/* one row that scrolls sideways, cards snap into place. The negative margin lets the row
          run to the screen edge on phones; the vertical padding leaves room for the card shadow.
          items-start: each card keeps its own height, so "Read more" on one doesn't stretch the others. */}
      <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 items-start gap-6 overflow-x-auto px-4 pb-4 pt-2 [scrollbar-width:thin] md:-mx-8 md:scroll-px-8 md:px-8">
        {feedbacks.map((item, index) => (
          <FeedbackCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
}
