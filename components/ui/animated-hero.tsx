"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
    const [titleNumber, setTitleNumber] = useState(0);
    const titles = useMemo(
        () => ["Exquisite", "Timeless", "Memorable", "Luxurious", "Delicious"],
        []
    );

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (titleNumber === titles.length - 1) {
                setTitleNumber(0);
            } else {
                setTitleNumber(titleNumber + 1);
            }
        }, 2000);
        return () => clearTimeout(timeoutId);
    }, [titleNumber, titles]);

    return (
        <div className="w-full bg-cream min-h-screen flex items-center justify-center relative overflow-hidden">

            {/* Background Gradient/Overlay maintained from original Hero */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#ffecd2] via-[#fcb69f] to-[#FFF8F0] opacity-50 z-0 pointer-events-none" />


            <div className="container mx-auto relative z-10 px-6">
                <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col text-center">

                    <div className="flex gap-4 flex-col items-center">
                        <h1 className="text-5xl md:text-7xl max-w-4xl tracking-tight text-center font-serif text-charcoal leading-tight">
                            <span className="text-terracotta">Dining that is</span>
                            <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1 min-h-[1.2em]">
                                &nbsp;
                                {titles.map((title, index) => (
                                    <motion.span
                                        key={index}
                                        className="absolute font-semibold text-charcoal"
                                        initial={{ opacity: 0, y: "-100%" }}
                                        transition={{ type: "spring", stiffness: 50 }}
                                        animate={
                                            titleNumber === index
                                                ? {
                                                    y: 0,
                                                    opacity: 1,
                                                }
                                                : {
                                                    y: titleNumber > index ? "-150%" : "150%",
                                                    opacity: 0,
                                                }
                                        }
                                    >
                                        {title}
                                    </motion.span>
                                ))}
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl leading-relaxed tracking-wide text-charcoal/80 max-w-2xl text-center font-light mt-4">
                            Where every meal becomes a memory. Experience the art of fine dining in the heart of the city, where tradition meets modern innovation.
                        </p>
                    </div>
                    <div className="flex flex-row gap-4 mt-4">
                        <a href="/booking">
                            <Button size="lg" className="gap-4 text-white bg-terracotta hover:bg-terracotta/90">
                                Reserve a Table <MoveRight className="w-4 h-4" />
                            </Button>
                        </a>
                        <a href="/#menu">
                            <Button size="lg" variant="outline" className="gap-4 uppercase tracking-widest border-terracotta text-terracotta hover:bg-terracotta hover:text-white">
                                View Menu <PhoneCall className="w-4 h-4" />
                            </Button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export { Hero };
