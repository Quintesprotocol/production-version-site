"use client";

import { useState } from "react";
import { Pill } from "./pill";
import { faqs } from "@/lib/faqs";


export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="section-with-guides py-32 px-6">
            {/* Guide lines */}
            <div className="guide-lines" />

            <div className="container mx-auto max-w-3xl relative z-10">
                <div className="text-center mb-16">
                    <Pill className="mb-6">Questions?</Pill>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-sentient">
                        Your Quintes Queries, <i className="font-light">Answered.</i>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className="border border-border hover:border-primary/30 transition-colors bg-background"
                            style={{
                                clipPath: "polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)"
                            }}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className="font-mono text-foreground uppercase text-sm pr-4">
                                    {faq.q}
                                </span>
                                <span className="font-mono text-primary text-xl shrink-0">
                                    {openIndex === i ? "−" : "+"}
                                </span>
                            </button>

                            {openIndex === i && (
                                <div className="px-6 pb-6 pt-0">
                                    <p className="font-mono text-sm text-foreground/60">{faq.a}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom divider */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </section>
    );
}
