import CertificateCard from "./CertificateCard"
import { PrismaClient } from "@prisma/client"
import SectionHeading from "@/components/SectionHeading"


export default async function Certification() {

    const prisma = new PrismaClient();
    const data = await prisma.certification.findMany({
        orderBy: {
            order: "asc",
        },
    })

    return (
        <section id="certifications" className="section">
            <SectionHeading
                title="Proudly Certified"
                subtitle="Each Certification Tells a Story of Growth"
            />

            {/* items-start: each card keeps its own height, so "Read more" on one doesn't stretch the others */}
            <div className='grid grid-cols-2 items-start gap-4 md:grid-cols-4 md:gap-6'>

                {data.map((eachEle) => (
                    <CertificateCard title={eachEle.title} url={eachEle.image} subTitle={eachEle.description} key={eachEle.id} />
                ))}


            </div>

        </section>
    )
}