import Image from "next/image";
import lemonyellowLogo from "@/public/images/lemon_yellow_logo.svg";
import cognizantLogo from "@/public/images/cognizant_logo.png";
import signzy from "@/public/images/signzyLogo.png";
import SectionHeading from "@/components/SectionHeading";

// link to a client or company inside a bullet
function Ext({ href, children }) {
  return (
    <a
      className="font-medium text-gray-900 underline decoration-gray-400 underline-offset-4 transition-colors hover:decoration-gray-900"
      rel="noopener noreferrer"
      target="_blank"
      href={href}
    >
      {children}
    </a>
  );
}

// emphasised words inside a bullet
function B({ children }) {
  return <span className="font-medium text-gray-900">{children}</span>;
}

// one job on the timeline; `name` is only for logos that don't spell out the company
function Job({ logo, logoClass, name, company, href, role, period, children }) {
  return (
    <li className="relative pl-6 md:pl-10">
      {/* timeline dot, sitting on the list's left border */}
      <span className="absolute -left-[5px] top-9 md:top-11 h-2.5 w-2.5 rounded-full bg-gray-900 ring-4 ring-[#f5f5f5]"></span>

      <div className="card p-5 md:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
            <a
              className="flex items-center gap-3"
              rel="noopener noreferrer"
              target="_blank"
              href={href}
            >
              <Image alt={`${company} logo`} src={logo} className={logoClass} />
              {name && <span className="text-xl font-medium">{name}</span>}
            </a>
            <h3 className="text-xl font-medium md:border-l md:border-gray-300 md:pl-5 md:text-2xl">
              {role}
            </h3>
          </div>
          <div className="w-max shrink-0 rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
            {period}
          </div>
        </div>

        <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-gray-600 marker:text-gray-400">
          {children}
        </ul>
      </div>
    </li>
  );
}

export default async function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        title="Experience Matters"
        subtitle="Where Knowledge Meets Application"
      />

      <ol className="ml-1.5 space-y-8 border-l border-gray-300">
        <Job
          logo={signzy}
          logoClass="h-9 w-auto"
          company="Signzy"
          href="https://www.signzy.com/"
          role="Software Development Engineer"
          period="Feb 2025 - Present"
        >
          <li>
            Led the frontend optimization of Savings Account, Credit Card and
            Headless onboarding flows at{" "}
            <Ext href="https://www.yes.bank.in/">YES Bank</Ext>, improving
            conversion rates and supporting 1400+ daily users.
          </li>
          <li>
            Spearheaded frontend development for{" "}
            <Ext href="https://bandhan.bank.in/">Bandhan Bank’s</Ext> Salary,
            Current, and NR onboarding journeys, leading a team of 3 developers
            and decreasing front-end related bugs by 15% through rigorous
            testing.
          </li>
          <li>
            Built an asynchronous Contract360 bulk export system using Temporal workflows, streaming signed contracts and audit trails to S3 as ZIP archives, with retries and rate limiting reducing export time by ~85%.
          </li>
        </Job>

        <Job
          logo={lemonyellowLogo}
          logoClass="h-11 w-11"
          name="Lemon Yellow LLP"
          company="Lemon Yellow LLP"
          href="https://www.lemonyellow.design/"
          role="Frontend Developer"
          period="May 2023 - November 2024"
        >
          <li>
            As <B>project owner</B>, developed a user-focused <B>Angular.js</B>{" "}
            frontend dashboard for international shipping client{" "}
            <Ext href="https://www.torm.com">Torm</Ext>, featuring real-time
            ship positioning, live data, and intuitive interfaces to enhance
            operational visibility and efficiency in ship monitoring and
            reporting.
          </li>
          <li>
            Partnered with <Ext href="https://www.sonyliv.com/">Sony Liv</Ext>{" "}
            on their <B>UEFA Euro Cup</B> and <B>Asian Games</B> events,
            creating and promptly updating key web pages like the medals and
            match schedule pages, and have been serving as a dedicated resource
            for all Sony Liv requirements from December 2023 to November 2024.
          </li>
          <li>
            Contributed to enhancing the lead generation process for{" "}
            <Ext href="https://www.indiashelter.in">India Shelter</Ext> by
            improving their loan application system. Utilized <B>React.js</B>{" "}
            to create a more intuitive, responsive user interface, streamlining
            the loan application workflow and increasing the number of
            qualified leads.
          </li>
          <li>
            Directed the development of <B>Seamless Middle East</B> event
            functionalities for{" "}
            <Ext href="https://www.lemonyellow.design/">lemonyellow.design</Ext>
            , contributing to the <B>GIFF</B> event and improving the UI and
            backend using the Django framework for a smooth, responsive
            experience.
          </li>
        </Job>

        <Job
          logo={cognizantLogo}
          logoClass="h-8 w-auto"
          company="Cognizant"
          href="https://www.cognizant.com/in/en"
          role="Java Full-Stack Developer"
          period="Oct 2022 - Feb 2023"
        >
          <li>
            Designed and developed dynamic and responsive websites using{" "}
            <B>HTML, CSS, JavaScript, bootstrap, Angular.js and Java</B>.
          </li>
          <li>
            Contributed to the development of a claim management application,
            which enabled users to submit insurance claims directly to the
            insurance company, resulting in an 80% reduction in processing
            time. As a member of a team of 4, this experience provided me with
            practical exposure to <B>Java Full Stack Development</B>, where I
            specifically worked on the <B>front-end</B> of the application.
          </li>
        </Job>
      </ol>
    </section>
  );
}
