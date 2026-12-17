"use client";

import { motion } from "framer-motion"

// covers the page until the first-load intro finishes; not keyed by route, so navigation doesn't replay it
const PageTransition = ({ children }) => {
    return (
        <div>
            <motion.div
                initial={{ opacity: 1 }}
                animate={{
                    opacity: 0,
                    transition: { delay: 1.5, duration: 0.4, ease: "easeInOut" },
                }}
                className="h-screen w-screen fixed bg-primary top-0 pointer-events-none"
            />
            {children}
        </div>
    )
}

export default PageTransition
