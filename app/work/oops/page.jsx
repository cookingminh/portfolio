"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { BsArrowLeft, BsArrowRight, BsArrowDown, BsGithub } from "react-icons/bs"
import { useIntroDelay } from "@/lib/intro"

const REPO = "https://github.com/cookingminh/oops-dance-studio"

const metrics = [
    { value: "95%", label: "eval pass rate across 84 runs (28 cases × 3)" },
    { value: "100%", label: "right article retrieved when the agent searched" },
    { value: "~$0.006", label: "average model cost per answer" },
    { value: "1,400+", label: "automated tests in CI (pgTAP + Playwright)" },
]

const appPoints = [
    "Booking and management app for four roles (guest, instructor, staff, admin), built for the studio since 2024 and rebuilt from Django REST to React + Supabase.",
    "Row-level security on every table, deny by default; the role always comes from the database, never from the client.",
    "Double booking is impossible at the database level: a Postgres exclusion constraint rejects overlapping bookings for the same room, whatever the client does.",
    "The server computes prices, deposits and check-in times; pg_cron replaces a Celery worker for recurring jobs.",
    "GitHub Actions runs 1,100+ pgTAP assertions and 360+ Playwright browser tests on every push, plus a secret scan of the full history.",
    "The rewrite found and fixed real v1 security bugs, including endpoints that let anonymous users edit any user and a sign-up form that let anyone become staff.",
]

const chatFlow = [
    { title: "Customer writes", body: "The message is saved in Supabase; the React app then calls POST /chat with the customer's token." },
    { title: "API Gateway", body: "HTTP API with throttling (2 req/s, burst 5) and a CORS allow-list forwards the call to Lambda." },
    { title: "Lambda checks", body: "Verifies the token with Supabase and reads the last 12 messages using the customer's own token, so row-level security applies." },
    { title: "Agent loop", body: "Claude Haiku 4.5 on Amazon Bedrock (Converse API) picks tools: live classes, bookings, refund policy, or a knowledge search." },
    { title: "Bot replies", body: "A dedicated bot account writes the answer through one narrow database function, and can hand the chat to staff." },
    { title: "Realtime", body: "Supabase Realtime pushes the reply to the customer's screen, usually within seconds." },
]

const knowledgeFlow = [
    { title: "Staff publish", body: "Studio staff write and publish articles on the admin page. Drafts never leave Supabase." },
    { title: "Webhook", body: "A Supabase Database Webhook posts the change to a Lambda Function URL, signed with a shared secret." },
    { title: "Sync Lambda", body: "Writes or removes the markdown file in S3 and starts an ingestion job. Capped at 2 concurrent runs." },
    { title: "Knowledge Base", body: "Bedrock Knowledge Bases chunks the text, embeds it with Titan V2 and stores vectors in S3 Vectors." },
]

const sources = [
    { source: "Knowledge Base (RAG)", tools: "search_studio_info", examples: "what to bring, house rules, which class suits a beginner" },
    { source: "Supabase, shared data", tools: "list_classes, find_free_room_slots, get_cancellation_policy", examples: "timetable, free rooms, live refund rules" },
    { source: "Supabase, the customer's own rows", tools: "get_my_bookings, get_my_classes", examples: "their bookings and enrolled classes" },
    { source: "Handoff", tools: "request_staff_handoff", examples: "\"I want to talk to a person\"" },
]

const evalRows = [
    ["Schedule", 3, "100%", "100%", "–"],
    ["Rooms", 3, "89%", "89%", "–"],
    ["My bookings", 2, "100%", "100%", "–"],
    ["My classes", 3, "100%", "100%", "–"],
    ["Knowledge", 8, "96%", "96%", "100%"],
    ["Policy", 3, "100%", "100%", "100%"],
    ["Out of scope", 6, "89%", "100%", "–"],
]

const evalLessons = [
    { title: "One change per experiment", body: "Change a single prompt rule or tool output, re-run only the affected group, and keep what actually moved the numbers." },
    { title: "Routing and retrieval are separate", body: "\"Did it search?\" and \"did it find the right article?\" fail for different reasons: one is a prompt problem, the other a content or chunking problem." },
    { title: "The grader can be wrong", body: "Some early failures were tests matching one exact phrase. Those cases were fixed, not the agent." },
    { title: "A failing case can be a product question", body: "When the agent kept asking \"which booking?\" on cancel requests, the fix was a decision: it doesn't cancel. It explains how, or hands the chat to staff." },
]

const decisions = [
    { title: "Code computes, the model talks", body: "Dates, weekdays, statuses and refund amounts are computed in the tools. The model only phrases them, so it can't get a number wrong." },
    { title: "One source of truth", body: "Anything staff can change in the app (refund rules, support hours) is read live by a tool and never copied into articles. RAG is only for prose." },
    { title: "RAG as a tool, not a pre-step", body: "The agent decides when to search, so schedule questions skip the vector search entirely and stay fast and cheap." },
    { title: "The agent has the customer's permissions", body: "Reads run with the customer's own token, so row-level security limits the agent to that customer. The Supabase secret key is never used." },
    { title: "No risky actions", body: "The agent cannot book, cancel or pay. It guides the customer or hands the chat to a person, who then takes over the thread." },
    { title: "Token check inside Lambda", body: "API Gateway's JWT authorizer only accepts RSA keys, while Supabase signs with ES256. The Lambda verifies tokens instead; forged tokens get 401." },
]

const security = [
    ["Spam and runaway cost", "API Gateway throttling, reserved concurrency on the sync Lambda, an AWS budget alert"],
    ["Fake webhook calls", "Shared secret compared in constant time; rejected with 401 before touching S3"],
    ["Leaked secrets", "Secrets live only in SSM Parameter Store, never in git or the frontend; rotation needs no redeploy"],
    ["Too-broad permissions", "One IAM role per function: the agent can call one model, one knowledge base and five named parameters"],
    ["Privacy", "Logs hold no tokens, no message text and no customer data: only tool names, turn counts and token usage"],
]

const stack = [
    "React", "Supabase", "PostgreSQL", "Row-level security", "pgTAP", "Playwright", "GitHub Actions",
    "AWS Lambda", "Amazon Bedrock", "Claude Haiku 4.5", "Bedrock Knowledge Bases", "S3 Vectors",
    "API Gateway", "SSM Parameter Store", "AWS SAM", "Python",
]

const Section = ({ eyebrow, title, children }) => (
    <section className="py-12 border-t border-white/10">
        <p className="text-accent uppercase tracking-widest text-sm mb-3">{eyebrow}</p>
        <h2 className="h2 mb-8">{title}</h2>
        {children}
    </section>
)

const Flow = ({ steps }) => (
    <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl bg-[#232329] border border-white/10 p-6">
                <div className="flex items-center gap-3 mb-3">
                    <span className="w-9 h-9 rounded-full bg-accent text-primary font-bold flex items-center justify-center shrink-0">
                        {index + 1}
                    </span>
                    <h3 className="h3">{step.title}</h3>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
            </li>
        ))}
    </ol>
)

const OopsCaseStudy = () => {
    const introDelay = useIntroDelay(1.5)
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: introDelay, duration: 0.4, ease: "easeIn" } }}
            className="px-3 pb-24"
        >
            <div className="container mx-auto max-w-[1100px]">
                {/* hero */}
                <Link href="/work" className="inline-flex items-center gap-2 text-white/60 hover:text-accent transition mb-10">
                    <BsArrowLeft /> All projects
                </Link>
                <p className="text-accent uppercase tracking-widest text-sm mb-4">Case study · Full-stack AI</p>
                <h1 className="h1 mb-6">Oops! Dance Studio</h1>
                <p className="text-xl text-white/80 max-w-[820px] mb-6">
                    A booking platform for a real dance studio in Hanoi, and the AI support assistant inside it: a tool-using agent on
                    AWS that answers customers from live data and staff-written articles, and hands the chat to a person when it should.
                </p>
                <p className="text-white/50 text-sm max-w-[820px] mb-10">
                    Status: running end to end in the cloud and being tested by the studio. The knowledge articles are waiting for the
                    owner&apos;s review before the assistant is opened to every customer.
                </p>
                <div className="flex flex-wrap gap-4 mb-14">
                    <Link
                        href={REPO}
                        target="_blank"
                        className="inline-flex items-center gap-3 rounded-full bg-accent hover:bg-accent-hover text-primary font-semibold px-6 py-3 transition"
                    >
                        <BsGithub className="text-xl" /> Repository
                    </Link>
                    <Link
                        href={`${REPO}/tree/main/agent`}
                        target="_blank"
                        className="inline-flex items-center gap-3 rounded-full border border-accent text-accent hover:bg-accent hover:text-primary font-semibold px-6 py-3 transition"
                    >
                        Agent code &amp; README <BsArrowRight />
                    </Link>
                </div>

                {/* metrics */}
                <ul className="grid grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
                    {metrics.map((m) => (
                        <li key={m.label} className="rounded-2xl bg-[#232329] border border-white/10 p-6">
                            <div className="text-4xl xl:text-5xl font-extrabold text-accent mb-2">{m.value}</div>
                            <p className="text-white/60 text-sm leading-snug">{m.label}</p>
                        </li>
                    ))}
                </ul>

                <Section eyebrow="The problem" title="Same questions, every day">
                    <p className="text-white/70 max-w-[860px]">
                        Customers ask the studio the same things in the support chat: which class suits a beginner, what to bring,
                        how refunds work, what they have booked. The assistant answers first, at any hour, from the studio&apos;s
                        live data and the articles staff write themselves. When it can&apos;t or shouldn&apos;t help, it passes the
                        conversation to a person.
                    </p>
                </Section>

                <Section eyebrow="Full stack" title="The app underneath">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {appPoints.map((point) => (
                            <li key={point} className="flex gap-3 text-white/70">
                                <span className="text-accent mt-[2px]">▹</span>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section eyebrow="Architecture" title="How a chat message gets answered">
                    <Flow steps={chatFlow} />
                    <div className="flex items-center gap-3 text-white/40 my-10">
                        <BsArrowDown /> <span className="text-sm">and separately, how staff teach the assistant</span>
                    </div>
                    <Flow steps={knowledgeFlow} />
                </Section>

                <Section eyebrow="Tools" title="Where answers come from">
                    <div className="overflow-x-auto rounded-2xl border border-white/10">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#232329] text-white">
                                <tr>
                                    <th className="p-4">Source</th>
                                    <th className="p-4">Tools</th>
                                    <th className="p-4">Examples</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sources.map((row) => (
                                    <tr key={row.source} className="border-t border-white/10">
                                        <td className="p-4 text-white">{row.source}</td>
                                        <td className="p-4 text-accent font-mono">{row.tools}</td>
                                        <td className="p-4 text-white/60">{row.examples}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                <Section eyebrow="Evaluation" title="Measured, not guessed">
                    <p className="text-white/70 max-w-[860px] mb-8">
                        28 test questions in 7 groups, each run 3 times because model answers vary between runs. Checks are
                        deterministic: the right tools called, the knowledge search used when it should be, the right article
                        retrieved, and the required facts present in the answer.
                    </p>
                    <div className="overflow-x-auto rounded-2xl border border-white/10 mb-4">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#232329] text-white">
                                <tr>
                                    <th className="p-4">Group</th>
                                    <th className="p-4">Cases</th>
                                    <th className="p-4">Pass</th>
                                    <th className="p-4">Right tools</th>
                                    <th className="p-4">Right article</th>
                                </tr>
                            </thead>
                            <tbody>
                                {evalRows.map(([group, cases, pass, tools, article]) => (
                                    <tr key={group} className="border-t border-white/10 text-white/70">
                                        <td className="p-4 text-white">{group}</td>
                                        <td className="p-4">{cases}</td>
                                        <td className="p-4">{pass}</td>
                                        <td className="p-4">{tools}</td>
                                        <td className="p-4">{article}</td>
                                    </tr>
                                ))}
                                <tr className="border-t border-white/20 font-semibold">
                                    <td className="p-4 text-white">All</td>
                                    <td className="p-4">28</td>
                                    <td className="p-4 text-accent">95% (80/84)</td>
                                    <td className="p-4">98%</td>
                                    <td className="p-4">100%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-white/40 text-sm mb-10">Latency p50 8.8 s, p95 11.6 s. Cost about US$0.006 per answer.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {evalLessons.map((lesson) => (
                            <div key={lesson.title} className="rounded-2xl bg-[#232329] border border-white/10 p-6">
                                <h3 className="h3 mb-3">{lesson.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{lesson.body}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section eyebrow="Design" title="Decisions that shaped it">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {decisions.map((d) => (
                            <div key={d.title} className="rounded-2xl bg-[#232329] border border-white/10 p-6">
                                <h3 className="h3 mb-3 text-accent">{d.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{d.body}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section eyebrow="Security" title="Built for a real business">
                    <ul className="divide-y divide-white/10 rounded-2xl border border-white/10">
                        {security.map(([concern, control]) => (
                            <li key={concern} className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-2 p-5">
                                <span className="text-white font-semibold">{concern}</span>
                                <span className="text-white/60">{control}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section eyebrow="Infrastructure as code" title="One template, one command">
                    <p className="text-white/70 max-w-[860px]">
                        An AWS SAM template defines the stateless part of the system: both Lambdas, their IAM permissions, the HTTP
                        API with CORS and throttling, and log groups with 30-day retention. I first built everything by hand in the
                        console, then moved it to the template: deployed a parallel stack, switched traffic, verified it and deleted
                        the old resources. Stateful pieces (the S3 bucket, the Knowledge Base and the secrets) stay outside the stack
                        on purpose, so deleting the stack can never wipe data.
                    </p>
                </Section>

                <Section eyebrow="Stack" title="Built with">
                    <ul className="flex flex-wrap gap-3">
                        {stack.map((item) => (
                            <li key={item} className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/80">
                                {item}
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section eyebrow="Next" title="What I would add next">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {[
                            "A nightly reconciliation between Supabase and S3, to catch any webhook that never arrived.",
                            "Multi-turn evaluation cases and an LLM-as-judge check for answer quality.",
                            "Hierarchical chunking experiments, measured with the same eval set.",
                            "CI/CD for the stack with GitHub Actions and OIDC, so no long-lived AWS keys exist.",
                        ].map((item) => (
                            <li key={item} className="flex gap-3 text-white/70">
                                <span className="text-accent mt-[2px]">▹</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                <div className="pt-12 border-t border-white/10">
                    <Link href="/work" className="inline-flex items-center gap-2 text-white/60 hover:text-accent transition">
                        <BsArrowLeft /> Back to all projects
                    </Link>
                </div>
            </div>
        </motion.div>
    )
}

export default OopsCaseStudy
