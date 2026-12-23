"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { ContactForm } from "../ContactForm/ContactForm"

export function ContactPrompt({ text }: { text: string }) {
    const [open, setOpen] = useState(false)
    const t = useTranslations('Home.Header.CallToAction')

    return (
        <>
            <p className="text-gray-300">{text}</p>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="px-4 py-3 mt-4 rounded-md bg-blueRadial"
            >
                {t('Contact')}
            </button>
            <ContactForm isOpen={open} onCloseAction={() => setOpen(false)} />
        </>
    )
}
