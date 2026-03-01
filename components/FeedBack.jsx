import FeedbackCard from "@/components/FeedBackCard";

export default function FeedBack() {
  const feedbacks = [
    {
      name: "Sunil Singh",
      designation:
        "Senior Vice President at YES Bank - Business Digital & Technology Solutions Group",
      feedback:
        "I have worked with Chetan on our current onboarding project -Optimus. Chetan is a hands on software engineer with good knowledge of coding and troubleshooting. He understands client requirement quickly and is able to come up with good solutions. Good member to have in your development team. Wishing you the very best Chetan!!",
      link: "https://www.linkedin.com/in/chetandighole/",
    },
  ];

  return (
    <div className="px-4 lg:px-16 py-16">
      {/* Section Title */}
      <div className="text-3xl md:text-5xl font-light">Proof in People</div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 font-[400] md:font-[500] text-[16px] md:text-[20px] pb-10 md:pb-[116px] lg:pb-16">
        When impact is reflected through other&apos;s words.
        <span className="bg-[#9E9E9E] h-[1px] w-full md:w-[273px] opacity-40"></span>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {feedbacks.map((item, index) => (
          <FeedbackCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
