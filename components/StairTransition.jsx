"use client"

import { motion } from "framer-motion"
import { useMarkIntroPlayed } from "@/lib/intro"

//components
import Stairs from "./Stairs"

// lives in the root layout and isn't keyed by route, so it only plays on the first page load
const StairTransition = () => {
    useMarkIntroPlayed()
    return (
        <>
            <div className="h-screen w-screen fixed top-0 left-0 pointer-events-none z-40 flex">
                <Stairs />
            </div>
            <motion.div
                className="h-screen w-screen fixed bg-primary top-0 pointer-events-none"
                initial={{ opacity: 1 }}
                animate={{
                    opacity: 0,
                    transition: { delay: 0.4, duration: 0.3, ease: "easeInOut" }
                }}
            />
        </>
    )
}

export default StairTransition
