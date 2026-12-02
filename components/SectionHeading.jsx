// title + subtitle + hairline that opens every section of the home page
export default function SectionHeading({ title, subtitle }) {
    return (
        <div className="mb-10 md:mb-14">
            <h2 className="text-3xl font-light tracking-tight md:text-5xl">{title}</h2>
            <div className="mt-2 flex flex-col items-start gap-3 text-base text-gray-500 md:flex-row md:items-center md:gap-4 md:text-lg">
                <p className="md:shrink-0">{subtitle}</p>
                <span className="h-px w-full bg-gray-300 md:w-auto md:flex-1"></span>
            </div>
        </div>
    )
}
