"use client"
import { motion } from "framer-motion"
import React, { useEffect, useMemo, useState } from "react"
import * as Select from "@radix-ui/react-select"
import { Check, ChevronDown } from "lucide-react"

import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"

import { BsGithub } from "react-icons/bs"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import Link from "next/link"
import Image from "next/image"
import WorkSliderBtns from "@/components/ui/WorkSliderBtns"
import { useIntroDelay } from "@/lib/intro"

const projects = [
    {
        type: ["AI", "Software Engineering"],
        category: "full stack AI",
        title: "Oops! Dance Studio",
        description:
            "Booking and management platform for a real dance studio in Hanoi, built and maintained since 2024 and rebuilt from Django to React + Supabase (row-level security, 1,100+ pgTAP assertions and 360+ Playwright tests in CI). Its AI support assistant runs on AWS Lambda with Claude on Amazon Bedrock: 7 tools over live bookings, RAG over staff-written articles, handoff to staff, 95% on a 28-case eval, all deployed as code with AWS SAM.",
        stack: [{ name: "React.js" }, { name: "Supabase" }, { name: "AWS Lambda" }, { name: "Amazon Bedrock" }, { name: "RAG" }, { name: "AWS SAM" }, { name: "GitHub Actions" }],
        image: "/assets/work/oops-hero.webp",
        live: "",
        caseStudy: "/work/oops",
        github: "https://github.com/cookingminh/oops-dance-studio",
    },
    {
        type: ["AI", "Software Engineering"],
        category: "full stack AI",
        title: "Scholarship Navigator",
        description:
            "Capstone for Spectrum Tuition: an LLM academic advisor with a planner, permission-scoped tool calling, memory and RAG grounding, while a deterministic engine decides eligibility and match scores. Full stack on Supabase/Postgres (Deno edge functions, RLS) with a GoHighLevel CRM integration and a Stripe payment flow, plus a sanitizer that blocks invented AI text. Recognised by Spectrum Tuition for its UX/UI design.",
        stack: [{ name: "OpenAI API" }, { name: "RAG" }, { name: "Supabase" }, { name: "Deno" }, { name: "Stripe" }, { name: "GoHighLevel" }],
        image: "",
        live: "",
        github: "",
    },
    {
        type: ["Bioinformatics", "Software Engineering"],
        category: "research",
        title: "ViraLift",
        description:
            "Gene-annotation transfer for viral genomes, built for the Farm2Vet project at VinUniversity and now a desktop app the lab installs. A protein-first engine (tblastn lifting, scored boundary rescue, codon and annotation checks, 2–4 references per run, variant calling against the reference) behind a React + FastAPI UI, wrapped with Tauri for Windows and macOS with signed auto-updates. 99.79% coordinate accuracy over 2,917 genes from 300 GenBank records across 3 swine viruses.",
        stack: [{ name: "Python" }, { name: "FastAPI" }, { name: "React.js" }, { name: "Tauri" }, { name: "tblastn" }, { name: "NCBI Entrez" }],
        image: "/assets/work/viralift/logo-card.png",
        live: "",
        caseStudy: "/work/viralift",
        github: "https://github.com/cookingminh/viralift",
    },
    {
        type: "Bioinformatics",
        category: "research",
        title: "Primer Analyzer",
        description:
            "Dockerized CLI tool that automates quality screening of DNA primers used in PCR genetic testing. Matched an industry-standard benchmark tool with near-zero error, enabling reliable large-scale primer validation for the Farm2Vet lab.",
        stack: [{ name: "Python" }, { name: "CLI" }, { name: "Docker" }, { name: "pytest" }],
        image: "",
        live: "",
        github: "https://github.com/cookingminh/primer-analyzer",
    },
    {
        type: "Game",
        category: "game",
        title: "Somi's Adventure",
        description:
            "Gameloft internship mini-game built on a provided C++ framework. Features game logic with the Singleton pattern and OOP, plus 2D animations for moving backgrounds and character sprites.",
        stack: [{ name: "C++" }, { name: "OOP" }, { name: "Singleton Pattern" }, { name: "2D Animation" }, { name: "Sprite Sheets" }],
        image: "/assets/work/somi_adventure.png",
        live: "",
        github: "https://github.com/cookingminh/somi_adventure/",
    },
    {
        type: ["AI", "Coursework"],
        category: "NLP coursework",
        title: "Meme Persuasion Detector",
        description:
            "Fine-tuned DeBERTa-v3 with two self-built heads (label-wise attention and token-level span tagging) to detect 20 persuasion techniques in meme text and highlight the words responsible. 0.53 micro-F1 and 0.45 span-F1 on a held-out test set, 62 ms per meme on a single T4 GPU, with political bias, calibration and explainability audits.",
        stack: [{ name: "PyTorch" }, { name: "DeBERTa-v3" }, { name: "Hugging Face" }],
        image: "",
        live: "",
        github: "",
    },
    {
        type: ["AI", "Coursework"],
        category: "computer vision coursework",
        title: "Drone Gesture Recognition",
        description:
            "Multi-frame CNN video classifier: a shared ImageNet-pretrained ResNet-18 over 5 frames plus a fusion head to classify 13 drone-marshalling gestures. Evaluated on an unseen subject to avoid leakage: 82.5% accuracy, 0.77 macro-F1, ~137 ms per sample on CPU.",
        stack: [{ name: "PyTorch" }, { name: "ResNet-18" }, { name: "CNN" }],
        image: "",
        live: "",
        github: "",
    },
    {
        type: ["Coursework", "Data Science"],
        category: "big data coursework",
        title: "Web User Data Pipeline",
        description:
            "Real-time data pipeline using Kafka and Spark Streaming to process checkout data and index results in Elasticsearch. Used HDFS and Cassandra for distributed storage and built Kibana dashboards to analyse user behaviour and transaction patterns.",
        stack: [
            { name: "Kafka" },
            { name: "Spark Streaming" },
            { name: "Hadoop (HDFS)" },
            { name: "Cassandra" },
            { name: "Elasticsearch" },
            { name: "Kibana" },
            { name: "Docker" },
        ],
        image: "/assets/work/big_data.png",
        live: "",
        github: "https://github.com/just-NPT/big_data_btl/",
    },
    {
        type: ["Coursework", "Data Science"],
        category: "data science coursework",
        title: "Practical Data Modelling",
        description:
            "Developed a full data science workflow using Python and Jupyter Notebook for classification and clustering tasks. Included data cleaning, feature exploration, building models, and evaluating performance.",
        stack: [{ name: "Python" }, { name: "Jupyter Notebook" }, { name: "scikit-learn" }, { name: "Pandas" }, { name: "Matplotlib" }],
        image: "/assets/work/rmit.png",
        live: "",
        github: "https://github.com/cookingminh/practicle_DS_A2",
    },
    {
        type: ["Coursework", "Data Science"],
        category: "data science coursework",
        title: "Recommender System",
        description:
            "Implemented five recommendation algorithms in Python to predict user-item ratings: user average, item average, User KNN, Item KNN, and a hybrid User-Item KNN. Compared their performance, optimized hyperparameters, and presented critical analysis on accuracy and efficiency.",
        stack: [{ name: "Python" }, { name: "Jupyter Notebook" }, { name: "NumPy" }, { name: "Pandas" }, { name: "Matplotlib" }],
        image: "/assets/work/rmit.png",
        live: "",
        github: "https://github.com/cookingminh/practicle_DS_A3",
    },
]

const Work = () => {
    const introDelay = useIntroDelay(1.5)

    // dropdown filter
    const [selectedType, setSelectedType] = useState("All")

    // slide index inside filtered list
    const [activeIndex, setActiveIndex] = useState(0)

    // options from data (a project can belong to several types)
    const types = useMemo(() => {
        return ["All", ...Array.from(new Set(projects.flatMap((p) => [].concat(p.type))))]
    }, [])

    // filtered projects
    const filteredProjects = useMemo(() => {
        if (selectedType === "All") return projects
        return projects.filter((p) => [].concat(p.type).includes(selectedType))
    }, [selectedType])

    // reset slide when changing filter
    useEffect(() => {
        setActiveIndex(0)
    }, [selectedType])

    // current project
    const project = filteredProjects[activeIndex] ?? filteredProjects[0]

    // auto number based on filtered order
    const displayNum = String(activeIndex + 1).padStart(2, "0")

    // github can be a single url or a list of { label, url }
    const repos = Array.isArray(project?.github)
        ? project.github
        : project?.github
            ? [{ label: "Github repository", url: project.github }]
            : []

    const handleSlideChange = (swiper) => {
        setActiveIndex(swiper.activeIndex)
    }

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: introDelay, duration: 0.4, ease: "easeIn" } }}
            className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0 px-3"
        >
            <div className="container mx-auto">
                {/* PJ type (dropdown) */}

                <div className="mb-6 flex items-center gap-4">
                    <div className="text-white/70">Project Type:</div>

                    <Select.Root value={selectedType} onValueChange={setSelectedType}>
                        <Select.Trigger
                            className="
                                        inline-flex items-center justify-between gap-3
                                        rounded-xl px-4 py-2 min-w-[180px]
                                        bg-white/5 backdrop-blur
                                        border border-white/10
                                        text-white
                                        hover:border-white/30
                                        transition
                                        outline-none
                                    "
                            aria-label="Project Type"
                        >
                            <Select.Value />
                            <Select.Icon>
                                <ChevronDown className="w-4 h-4 text-white/60" />
                            </Select.Icon>
                        </Select.Trigger>

                        <Select.Portal>
                            <Select.Content
                                position="popper"
                                sideOffset={8}
                                className="
          z-50 w-[200px]
          rounded-xl border border-white/10
          bg-[#0b0b0b]/95 backdrop-blur
          shadow-2xl
        "
                            >
                                <Select.Viewport className="p-2 space-y-1">
                                    {types.map((t) => (
                                        <Select.Item
                                            key={t}
                                            value={t}
                                            className="
                relative flex items-center
                rounded-lg px-3 py-2
                text-white/80
                cursor-pointer select-none
                outline-none
                hover:bg-white/10
                data-[state=checked]:bg-white/10
                data-[state=checked]:text-white
                gap-2
              "
                                        >
                                            <Select.ItemIndicator className="">
                                                <Check className="w-4 h-4 text-accent" />
                                            </Select.ItemIndicator>

                                            <Select.ItemText className="pl-6">
                                                {t}
                                            </Select.ItemText>
                                        </Select.Item>
                                    ))}
                                </Select.Viewport>
                            </Select.Content>
                        </Select.Portal>
                    </Select.Root>

                    <div className="text-white/50 text-sm">
                        {filteredProjects.length} project
                        {filteredProjects.length !== 1 && "s"}
                    </div>
                </div>

                {/* PJ Info */}
                <div className="flex flex-col xl:flex-row xl:gap-[30px]">
                    {/* PJ description */}
                    <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
                        <div className="flex flex-col gap-[30px] h-[50%]">
                            {/* outline num (AUTO) */}
                            <div className="text-8xl leading-none font-extrabold text-transparent text-outline">{displayNum}</div>

                            {/* project category */}
                            <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500 capitalize">
                                {project?.category} project
                            </h2>

                            {/* project title */}
                            <h2 className="text-[42px] font-bold leading-none text-accent group-hover:text-accent transition-all duration-500 capitalize">
                                "{project?.title}"
                            </h2>

                            {/* project description */}
                            <p className="text-white/60">{project?.description}</p>

                            {/* stack */}
                            <ul className="flex flex-wrap gap-4">
                                {project?.stack?.map((item, index) => (
                                    <li key={index} className="text-xl text-accent">
                                        {item.name}
                                        {index !== project.stack.length - 1 && ","}
                                    </li>
                                ))}
                            </ul>

                            {/* border */}
                            <div className="border border-white/20"></div>

                            {/* buttons */}
                            <div className="flex items-center gap-4">
                                {/* case study button */}
                                {project?.caseStudy && (
                                    <Link
                                        href={project.caseStudy}
                                        className="h-[52px] px-6 rounded-full bg-accent hover:bg-accent-hover text-primary font-semibold flex items-center transition"
                                    >
                                        Read case study →
                                    </Link>
                                )}
                                {/* github project button */}
                                {repos.length > 0 ? (
                                    repos.map((repo) => (
                                        <Link key={repo.url} href={repo.url} target="_blank">
                                            <TooltipProvider delayDuration={100}>
                                                <Tooltip>
                                                    <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                                                        <BsGithub className="text-white text-3xl group-hover:text-accent" />
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>{repo.label}</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </Link>
                                    ))
                                ) : (
                                    <span className="text-white/40">Private repository</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Images */}
                    <div className="w-full xl:w-[50%]">
                        <Swiper
                            key={selectedType}
                            spaceBetween={30}
                            slidesPerView={1}
                            className="xl:h-[520px] mb-12 gap-2"
                            onSlideChange={handleSlideChange}
                        >
                            {filteredProjects.map((p, index) => (
                                <SwiperSlide key={`${p.title}-${index}`} className="w-full">
                                    <div className="h-[480px] relative group flex justify-center items-center px-[56px]">
                                        {/* overlay */}
                                        <div className="absolute top-0 bottom-0 w-full h-full z-10"></div>

                                        {/* image */}
                                        <div className="relative h-full w-full">
                                            {p.image ? (
                                                <Image src={p.image} fill className={`object-cover rounded-2xl ${p.imageClass ?? ""}`} alt={p.title} />
                                            ) : (
                                                // placeholder until a screenshot is added
                                                <div className="h-full w-full rounded-2xl bg-[#232329] border border-white/10 flex flex-col justify-center items-center gap-4 px-10 text-center">
                                                    <span className="text-accent uppercase tracking-widest text-sm">{[].concat(p.type).join(" · ")}</span>
                                                    <span className="text-4xl xl:text-5xl font-extrabold">{p.title}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}

                            {/* slider buttons */}
                            <WorkSliderBtns
                                containerStyles="flex gap-2 absolute right-0 top-[218px] z-20 w-full justify-between pointer-events-none"
                                btnStyles="pointer-events-auto bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all rounded-full"
                            />
                        </Swiper>
                    </div>
                </div>
            </div>
        </motion.section >
    )
}

export default Work