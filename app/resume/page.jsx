"use client"

import {
    FaJava,
    FaJs,
    FaReact,
    FaDocker,
    FaGitAlt,
    FaAws,
} from "react-icons/fa"
import {
    SiPython,
    SiCplusplus,
    SiPytorch,
    SiTensorflow,
    SiHuggingface,
    SiApachekafka,
    SiApachespark,
    SiFastapi,
    SiTauri,
    SiPandas,
    SiDjango,
    SiTailwindcss,
    SiSupabase,
} from "react-icons/si"

//about data
const about = {
    title: "About me",
    description: "Hi, I’m Leo Pham, an AI engineer in Melbourne with a Master of AI from RMIT and a Computer Engineering degree. I build full-stack products with AI agents inside them: a support assistant on AWS (Lambda, Bedrock, RAG) for a real dance studio, an LLM scholarship advisor with Stripe and GoHighLevel integrations, and a validated bioinformatics tool for VinUniversity’s Smart Health Center that now ships as a desktop app its lab uses, with evaluation, guardrails and least-privilege access built in.",
    info: [
        {
            fieldName: "Name",
            fieldValue: "Leo Pham",
        },
        {
            fieldName: "Phone",
            fieldValue: "(+61) 450 362 292",
        },
        {
            fieldName: "Location",
            fieldValue: "Melbourne, VIC",
        },
        {
            fieldName: "Work rights",
            fieldValue: "Full working rights",
        },
        {
            fieldName: "Nationality",
            fieldValue: "Vietnamese",
        },
        {
            fieldName: "Email",
            fieldValue: "minh.pn040401@gmail.com",
        },
        {
            fieldName: "Open to",
            fieldValue: "AI Engineer & Full-Stack roles",
        },
        {
            fieldName: "Languages",
            fieldValue: "English, Vietnamese",
        },
        {
            fieldName: "IELTS",
            fieldValue: "7.0 Overall",
        },
    ]
}
//experience data
const experience = {
    icon: '',
    title: 'My experience',
    description: 'From LLM-powered products to computational genomics research, I build AI and data tools and ship them to the people who use them.',
    items: [
        {
            company: 'Oops Dance Studio (freelance)',
            position: 'Full-Stack & AI Developer',
            duration: '08/2024 – Present'
        },
        {
            company: 'Scholarship Navigator · Spectrum Tuition',
            position: 'Software Engineer (Capstone)',
            duration: '08/2026 – Present'
        },
        {
            company: 'VinUniversity – Smart Health Center',
            position: 'Research Assistant · Farm2Vet',
            duration: '03/2026 – Present'
        },
        {
            company: 'Gameloft',
            position: 'Game Development Intern',
            duration: '07/2022 – 08/2022'
        },
    ]
}

//education data
const education = {
    icon: '',
    title: 'My education',
    description: 'I graduated from RMIT University with a Master of Artificial Intelligence with Distinction (GPA 3.5/4.0), with coursework in Deep Learning, Computational ML (HD), Data Mining (HD) and AI. I also hold a Bachelor of Computer Engineering from Hanoi University of Science and Technology, the top-ranked Computer Science and Engineering institution in Vietnam.',
    items: [
        {
            institution: 'RMIT University',
            degree: 'Master of Artificial Intelligence',
            honours: 'Distinction · GPA 3.5/4.0',
            duration: '2025 – 11/2026'
        },
        {
            institution: 'Hanoi University of Science and Technology',
            degree: 'Bachelor of Computer Engineering',
            duration: '2019 – 07/2024'
        },
    ]
}

//skills data
const skills = {
    title: "My skills",
    description: 'Python-first, with hands-on deep learning in PyTorch (NLP, vision), big data tooling, and the web stack to put models in front of users.',
    skillList: [
        {
            icon: <FaGitAlt />,
            name: "git",
        },
        {
            icon: <FaDocker />,
            name: "docker",
        },
        {
            icon: <SiPython />,
            name: "python",
        },
        {
            icon: <SiCplusplus />,
            name: "c++",
        },
        {
            icon: <FaJava />,
            name: "java",
        },
        {
            icon: <FaJs />,
            name: "javascript",
        },
        {
            icon: <SiPytorch />,
            name: "pytorch",
        },
        {
            icon: <SiTensorflow />,
            name: "tensorflow",
        },
        {
            icon: <SiHuggingface />,
            name: "hugging face transformers",
        },
        {
            icon: <SiPandas />,
            name: "pandas",
        },
        {
            icon: <SiApachekafka />,
            name: "kafka",
        },
        {
            icon: <SiApachespark />,
            name: "spark streaming",
        },
        {
            icon: <SiFastapi />,
            name: "fastapi",
        },
        {
            icon: <FaReact />,
            name: "react.js",
        },
        {
            icon: <SiTauri />,
            name: "tauri",
        },
        {
            icon: <SiSupabase />,
            name: "supabase",
        },
        {
            icon: <FaAws />,
            name: "aws",
        },
        {
            icon: <SiDjango />,
            name: "django",
        },
        {
            icon: <SiTailwindcss />,
            name: "tailwind.css",
        },
    ]
}

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ScrollArea } from "@/components/ui/scroll-area"
import { motion } from "framer-motion"
import { useIntroDelay } from "@/lib/intro"

const Resume = () => {
    const introDelay = useIntroDelay(1.5)
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
                transition: { delay: introDelay, duration: 0.4, ease: "easeIn" }
            }}
            className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0 px-3"
        >
            <div className="container mx-auto">
                <Tabs
                    defaultValue="experience"
                    className="flex flex-col xl:flex-row gap-[60px]"
                >
                    <TabsList
                        className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6"
                    >
                        <TabsTrigger value="experience">Experience</TabsTrigger>
                        <TabsTrigger value="education">Education</TabsTrigger>
                        <TabsTrigger value="skills">Skills</TabsTrigger>
                        <TabsTrigger value="about">About me</TabsTrigger>
                    </TabsList>

                    {/* content */}
                    <div className="min-h-[70vh] w-full">
                        {/* experience */}
                        <TabsContent value="experience" className="w-full">
                            <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                <h3 className="text-4xl font-bold">{experience.title}</h3>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{experience.description}</p>
                                <ScrollArea className="h-[400px]">
                                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                                        {experience.items.map((item, index) => {
                                            return (
                                                <li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                                                    <span className="text-accent">{item.duration}</span>
                                                    <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">{item.position}</h3>
                                                    <div className="flex items-center gap-3">
                                                        {/* dot */}
                                                        <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                                        <p className="text-white/60">{item.company}</p>
                                                    </div>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </ScrollArea>
                            </div>
                        </TabsContent>
                        {/* education */}
                        <TabsContent value="education" className="w-full">
                            <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                <h3 className="text-4xl font-bold">{education.title}</h3>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{education.description}</p>
                                <ScrollArea className="h-[400px]">
                                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                                        {education.items.map((item, index) => {
                                            return (
                                                <li key={index} className="bg-[#232329] min-h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                                                    <span className="text-accent">{item.duration}</span>
                                                    <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">{item.degree}</h3>
                                                    <div className="flex items-center gap-3">
                                                        {/* dot */}
                                                        <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                                        <p className="text-white/60">{item.institution}</p>
                                                    </div>
                                                    {item.honours && <p className="text-accent text-sm mt-1">{item.honours}</p>}
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </ScrollArea>
                            </div>
                        </TabsContent>
                        {/* skills */}
                        <TabsContent value="skills" className="w-full h-full">
                            <div className="flex flex-col gap-[30px]">
                                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                    <h3 className="text-4xl font-bold">{skills.title}</h3>
                                    <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{skills.description}</p>
                                </div>
                                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                                    {skills.skillList.map((skill, index) => {
                                        return (
                                            <li key={index}>
                                                <TooltipProvider delayDuration={100}>
                                                    <Tooltip>
                                                        <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group">
                                                            <div className="text-6xl group-hover:text-accent group-hover:text-7xl  transition-all duration-300">{skill.icon}</div>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p className="capitalize">{skill.name}</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </TabsContent>
                        {/* about */}
                        <TabsContent value="about" className="w-full text-center xl:text-left">
                            <div className="flex flex-col gap-[30px]">
                                <h3 className="text-4xl font-bold">{about.title}</h3>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{about.description}</p>
                                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-6 max-w-[760px] mx-auto xl:mx-0">
                                    {about.info.map((item, index) => {
                                        return (
                                            <li key={index} className="flex items-center justify-center xl:justify-start gap-4">
                                                <span className="text-white/60 whitespace-nowrap">{item.fieldName}</span>
                                                <span className="text-xl">{item.fieldValue}</span>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </motion.div>
    )
}

export default Resume