"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedinIn, FaGithub } from "react-icons/fa"
import Link from "next/link"

const info = [
    {
        icon: <FaPhoneAlt />,
        title: "Phone",
        description: "(+61) 450 362 292"
    },
    {
        icon: <FaEnvelope />,
        title: "Email",
        description: "minh.pn040401@gmail.com",
        href: "mailto:minh.pn040401@gmail.com"
    },
    {
        icon: <FaMapMarkerAlt />,
        title: "Location",
        description: "Melbourne, VIC 3056"
    },
    {
        icon: <FaLinkedinIn />,
        title: "LinkedIn",
        description: "linkedin.com/in/minh-leo-pham",
        href: "https://www.linkedin.com/in/minh-leo-pham"
    },
    {
        icon: <FaGithub />,
        title: "GitHub",
        description: "github.com/cookingminh",
        href: "https://github.com/cookingminh"
    },
]

import { motion } from "framer-motion"
import { useIntroDelay } from "@/lib/intro"

const Contact = () => {
    const introDelay = useIntroDelay(1.5)
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: introDelay, duration: 0.4, ease: "easeIn" } }}
            className="py-6 px-3"
        >
            <div className="container mx-auto">
                <div className="flex flex-col xl:flex-row gap-[30px]">
                    {/* form */}
                    {/*
                    <div className="xl:w-[54%] order-2 xl:order-none">
                        <form className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl">
                            <h3 className="text-4xl text-accent">Let's work together</h3>
                            <p className="text-white/60">Description</p>
                            // input 
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input type="firstname" placeholder="Firstname" />
                                <Input type="lastname" placeholder="Lastname" />
                                <Input type="email" placeholder="Email address" />
                                <Input type="phone" placeholder="Phone number" />
                            </div>
                            //select 
                            <Select>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Select a service</SelectLabel>
                                        <SelectItem value="est">Web Development</SelectItem>
                                        <SelectItem value="cst">AI Engineer</SelectItem>
                                        <SelectItem value="mst">Game Development</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            //text area 
                            <Textarea
                                className="h-[200px]"
                                placeholder="Type your message here"
                            />
                            //button
                            <Button size="md" className="max-w-40">Send message</Button>
                        </form>

                        
                </div>
                */}
                    {/* info */}
                    {/* <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0"> */}
                    <div className="flex-1 flex items-center justify-center order-1 xl:order-none mb-8 xl:mb-0">
                        <ul className="flex flex-col gap-10">
                            {info.map((item, index) => {
                                return (
                                    <li key={index} className="flex items-center gap-6">
                                        <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
                                            <div className="text-[28px]">{item.icon}</div>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white/60">{item.title}</p>
                                            {item.href ? (
                                                <Link href={item.href} target="_blank" className="text-xl hover:text-accent transition-all">
                                                    {item.description}
                                                </Link>
                                            ) : (
                                                <h3 className="text-xl">{item.description}</h3>
                                            )}
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </motion.section >
    )
}

export default Contact