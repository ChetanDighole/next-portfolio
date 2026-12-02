"use client"
import { useState } from "react"
import github from '@/public/images/github.png'
import linkedIn from '@/public/images/linkedin_footer.png'
import twitter from '@/public/images/twitter_footer.png'
import hashnode from '@/public/images/hashnode.png'
import Image from 'next/image'

export default function Footer() {

    const [emailData, setEmailData] = useState({
        email: '',
        subject: '',
        message: ''
    })

    const handleChange = (e) => {
        setEmailData({
            ...emailData,
            [e.target.name]: e.target.value
        })
        console.log(emailData)
    }

    const submitMail = async () => {
        if (!emailData.email) {
            return
        }
        await fetch('/api/extra/email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: emailData.email,
                subject: emailData.subject,
                message: emailData.message
            })
        })

        setEmailData({
            email: '',
            subject: '',
            message: ''
        })


    }


    return (
        <footer id="contact" className="scroll-mt-16 bg-[#0F0F0F] text-white">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-20">

                <div>
                    <h2 className="text-3xl font-light tracking-tight md:text-5xl">Work with Me</h2>
                    <p className="mt-3 text-lg text-gray-400">Ready to collaborate? Let’s discuss your project.</p>
                    <div className='mt-8 flex flex-wrap items-center gap-3'>

                        <a className="transition hover:-translate-y-1 hover:opacity-80" href='https://github.com/ChetanDighole' target="_blank" rel="noopener noreferrer">
                            <Image alt='GitHub' src={github} className='w-10 h-10' />
                        </a>

                        <a className="transition hover:-translate-y-1 hover:opacity-80" href='https://www.linkedin.com/in/chetan-dighole-197b80205/' target="_blank" rel="noopener noreferrer">
                            <Image alt='LinkedIn' src={linkedIn} className='w-10 h-10 invert' />
                        </a>

                        <a className="transition hover:-translate-y-1 hover:opacity-80" href='https://twitter.com/ChetanDighole' target="_blank" rel="noopener noreferrer">
                            <Image alt='Twitter' src={twitter} className='w-10 h-10 invert' />
                        </a>

                        <a className="transition hover:-translate-y-1 hover:opacity-80" href='https://codewithchetan.hashnode.dev/' target="_blank" rel="noopener noreferrer">
                            <Image alt='Hashnode' src={hashnode} className='w-10 h-10 invert' />
                        </a>

                    </div>
                </div>
                <div className="space-y-4">
                    <input type="email" placeholder="Your Email" aria-label="Your email" onChange={handleChange} name="email" value={emailData.email}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-100 placeholder-gray-500 transition-colors focus:border-white/40 focus:outline-none"
                    />

                    <input type="text" placeholder="Subject" aria-label="Subject" onChange={handleChange} name="subject" value={emailData.subject}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-100 placeholder-gray-500 transition-colors focus:border-white/40 focus:outline-none"
                    />

                    <textarea placeholder="Message" aria-label="Message" onChange={handleChange} name="message" value={emailData.message}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-100 placeholder-gray-500 transition-colors focus:border-white/40 focus:outline-none"
                        rows="4" ></textarea>

                    <button onClick={() => submitMail()} className="h-12 w-full rounded-lg bg-white text-base font-medium text-[#0F0F0F] transition hover:bg-gray-200 active:translate-y-px">
                        Send
                    </button>
                </div>
            </div>

            <div className="border-t border-white/10 px-4 py-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Chetan Dighole
            </div>
        </footer>
    )
}