import MainImage from '@/public/images/mainImage.png'
import Image from 'next/image'
import India from '@/public/images/india.svg'

export default function HeroSection() {

    return (
        <section className="relative isolate overflow-hidden">
            <div aria-hidden className="hero-grid absolute inset-0 -z-10"></div>

            {/* 4rem = navbar height, so navbar + hero fill the first screen on desktop */}
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-8 px-4 py-10 md:px-8 lg:min-h-[calc(100vh-4rem)] lg:flex-row lg:gap-16 lg:py-0">

                <Image alt='Chetan Dighole' src={MainImage} priority className='mainImageClass hero-in h-auto w-72 md:w-96 lg:w-[440px]' />

                <div className='hero-in text-center [animation-delay:150ms] lg:text-left'>
                    <p className='text-sm font-medium uppercase tracking-[0.25em] text-gray-500 md:text-base'>Hi there! I am</p>
                    <h1 className='mt-3 text-5xl font-bold tracking-tight md:text-6xl'>CHETAN DIGHOLE</h1>
                    <p className='mt-3 text-2xl font-medium md:text-3xl'>Full-Stack Web Developer</p>
                    <p className='mt-4 text-lg text-gray-600 md:text-xl'>Bringing websites to life, one pixel at a time.</p>
                    <p className='mt-1 flex items-center justify-center gap-2 text-lg text-gray-600 md:text-xl lg:justify-start'>Mumbai, India <Image alt='Indian flag' src={India} className='h-7 w-7' /></p>

                    <div className='mt-8 flex flex-wrap justify-center gap-3 lg:justify-start'>
                        {/* <a href='#projects' className='btn px-6 py-3 text-base'>View my work</a> */}
                        <a href='#contact' className='btn-outline px-6 py-3 text-base'>Get in touch</a>
                    </div>
                </div>
            </div>
        </section>
    )
}
