import { PrismaClient } from "@prisma/client";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

export default async function Skills() {
  const prisma = new PrismaClient();

  const data = await prisma.skill.findMany({
    orderBy: {
      order: "asc",
    },
  });

  return (
    <section id="skills" className="section">
      <SectionHeading
        title="Magic Happens Here"
        subtitle="A Collection of Tools and Technologies I Use to Bring Ideas to Life"
      />

      {/* auto-fill: as many equal tiles per row as fit, whatever the number of skills */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-3 md:gap-4">
        {data.map((eachEle) => (
          <div
            className="group flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            key={eachEle.id}
          >
            <Image
              alt={`${eachEle.title} logo`}
              src={eachEle.image}
              width={80}
              height={80}
              className="h-12 w-12 object-contain grayscale transition duration-300 group-hover:grayscale-0"
            />
            <h4 className="text-center text-sm text-gray-600">{eachEle.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
