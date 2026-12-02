import projectImg from '@/public/images/project/taskMaster.png'
import dynamicQrImg from '@/public/images/dynamicqr.png'
import ProjectCards from '@/components/ProjectCard'
import AtoZ from "@/public/images/atoz.jpg"
import SectionHeading from "@/components/SectionHeading"

export default function Projects() {
    const projects = [
        {
            title: "Dynamic QR",
            description: "The Dynamic QR is a versatile tool designed to generate QR codes that can dynamically update content without requiring a new code each time. Users can create QR codes linked to modifiable data, making it perfect for applications where quick access and content flexibility are key, such as event management, digital marketing, and contact sharing. The app offers a user-friendly interface for generating, customizing, and managing QR codes efficiently.",
            techStack: ["Nextjs", "Next-Auth", "PostgreSQL", "Prisma", "Tailwind"],
            image: dynamicQrImg,
            liveLink: "https://dynamicqrcode.vercel.app/",
            sourceCode: "https://github.com/ChetanDighole/dynamic-qr",
        },
        {
            title: "Task Master",
            description: "Task Master is a powerful productivity tool that lets you stay organized and on top of all your tasks and goals. With Task Master, you can easily create multiple lists for anything you need to keep track of, whether it's your grocery shopping, your work projects, your travel plans, or your daily routines.",
            techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Mongoose", "Tailwind"],
            image: projectImg,
            liveLink: "https://task-master-aee6.vercel.app/",
            sourceCode: "https://github.com/ChetanDighole/Task-Master",
        },
        {
            title: "AtoZ ecommerce frontend",
            description: "This frontend React app provides a streamlined shopping experience by integrating with the Fakestore API to display a range of products. Users can easily add items to a cart and search for specific products. The app uses Redux for efficient state management, ensuring that the cart and search features respond quickly and maintain accurate data. With an intuitive UI and essential e-commerce functionality, this app serves as a robust foundation for an online shopping experience.",
            techStack: ["React.js", "Redux", "fakestoreapi", "Tailwind"],
            image: AtoZ,
            liveLink: "https://authenticate-assignment-azure.vercel.app/",
            sourceCode: "https://github.com/ChetanDighole/E-Commerce-Application-Clone-ineuron",
        },
    ];
    return (
        <section id="projects" className="section">
            <SectionHeading
                title="Built with Purpose"
                subtitle="Projects that Blend Functionality with Creativity."
            />

            <div className="flex flex-col gap-6">

                {/* items-start: each card keeps its own height, so "Read more" on one doesn't stretch the others */}
                <div className="grid items-start gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <ProjectCards {...project} key={index} />
                    ))}
                </div>


                <div className='flex items-center justify-center mt-4'>
                    <a className="btn-outline px-6 py-3 text-base" href='https://github.com/ChetanDighole' target="_blank" rel="noopener noreferrer">
                        More on GitHub →
                    </a>
                </div>

            </div>

        </section>
    )
}