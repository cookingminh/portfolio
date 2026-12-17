"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { BsArrowLeft, BsArrowRight, BsGithub, BsDownload } from "react-icons/bs"
import { useIntroDelay } from "@/lib/intro"

const REPO = "https://github.com/cookingminh/viralift"

const metrics = [
    { value: "99.79%", label: "coordinate accuracy over 2,917 gene predictions" },
    { value: "3 viruses", label: "PRRSV, FMDV and PEDV · 300 GenBank records" },
    { value: "285", label: "automated tests on the engine and the web API" },
    { value: "Win + macOS", label: "desktop app with signed auto-updates, BLAST+ bundled" },
]

const problems = [
    {
        title: "Annotated, but named differently",
        body: "Every lab labels the same gene its own way, in /gene, /product or /note. PRRSV ORF5 arrives as GP5, gp5, glycoprotein 5 or major envelope glycoprotein; FMDV 3C as 3Cpro, 3C, protease 3C.",
        fix: "A per-virus alias config maps each raw name to one canonical name. A lookup, no alignment needed.",
    },
    {
        title: "Not annotated at all",
        body: "Many records are bare genomic sequence, or annotate only the P1/P2/P3 precursors and leave short peptides such as 2A out entirely.",
        fix: "tblastn lifts each reference protein onto the record, then start, stop, frame and internal-stop codons are checked.",
    },
]

const runFlow = [
    { title: "Setup", body: "Drop a GenBank file. The virus is recognised and its saved reference suggested; add 2–4 references when the set spans lineages." },
    { title: "Names", body: "Names the alias config does not know are listed with where they sit on the reference, so a sub-part is not mistaken for a gene. Mappings are saved for the next run." },
    { title: "Run", body: "Direct extraction for names that resolve, tblastn lifting for everything missing, then the codon checks and the annotation check." },
    { title: "Results", body: "One row per record, one column per gene. Clicking a cell opens the record and the gene underneath, with the genome map and the evidence behind each call." },
    { title: "Export", body: "Pick the genes, set coverage and identity filters, choose how FASTA headers are built. The full table and the variant list export as TSV." },
]

const engine = [
    "Protein first. DNA alignment breaks down between lineages; the reference protein still finds its gene. That design has no dependency on a nucleotide pass succeeding.",
    "Boundary rescue is scored, not greedy: candidate start codons are ranked by frame and by how close the resulting CDS is to the reference length, instead of taking the nearest ATG.",
    "A lift that reads past the record's real stop is trimmed back to the first in-frame stop, and a CDS with an internal stop is rejected rather than quietly exported.",
    "Reference conventions are followed, not fought: a gene whose own reference has no start codon (a −1 frameshift product such as PRRSV ORF1b) passes without one, and the same now holds for a reference without a stop codon.",
    "Annotated genes are aligned back to the reference protein of the same name, so a 69 nt fragment labelled VP1 is caught instead of being trusted.",
    "Every rule is generic and leakage-free: it fires on a measurable property of the reference, never on a virus or gene name, and never reads the truth annotation.",
]

const validation = [
    ["PRRSV", "736", "646", "99.73%"],
    ["FMDV", "1,171", "1,137", "99.83%"],
    ["PEDV", "1,010", "997", "99.80%"],
]

const foundBugs = [
    { title: "A start codon 72 bp too far in", body: "When the alignment missed the N-terminus, the search grabbed an internal ATG. Anchoring it upstream by the number of unaligned reference residues moved delta_start from +72 to 0 and turned ~29 failing ORF7 records into exact matches." },
    { title: "Reading past the real stop", body: "Lifts that followed a longer reference ran through the record's own stop codon. Trimming to the first in-frame stop fixed ~40 ORF1a records." },
    { title: "A check that was missing", body: "The validator accepted a CDS with a stop codon in the middle. Adding that check blocked impossible ORFs and made the trimming fix verifiable." },
    { title: "A convention, not a bug", body: "ORF1b starts where a ribosome shifts frame, so every lab picks a slightly different base. The tool stopped forcing an ATG there and reports the case instead: knowing which differences not to chase is part of the result." },
]

const desktop = [
    { title: "Streamlit → React", body: "The research UI was rebuilt as a React front end over a FastAPI backend: a dense records × genes matrix, a genome map with ribbons from reference to record, light and dark themes." },
    { title: "Tauri shell", body: "The same web app ships as a native window for Windows and macOS. NCBI BLAST+ is bundled, so a biologist installs one file and nothing else." },
    { title: "Updates that verify themselves", body: "GitHub Actions builds all three targets, signs the updater manifest, and the app checks that signature before installing and restarting. Alias configs, saved references and keys live outside the app, so an update never touches them." },
    { title: "Shipped to the lab", body: "Installed by the Farm2Vet team at VinUniversity's Smart Health Center. In-app feedback sends a bug report, alias request or idea with a screenshot; sequences never leave the machine." },
]

const lab = [
    "Worked with the lab remotely: took tasks from the Farm2Vet team, delivered them on my own schedule, and walked through the results in regular review meetings.",
    "Built from their feedback. The people using the tool are biologists, not engineers, so what they flagged after each run set the next thing to fix — the in-app feedback form exists for exactly that.",
    "Learned the domain rather than treating the records as strings: genome organisation, ORFs and polyprotein processing, ribosomal frameshifts, codon conventions, and how BLAST behaves between lineages.",
    "Researching and writing it up: designing the validation, running the comparisons, and drafting the manuscript now in preparation.",
    "The lab recognised the results, and the work grew from a one-off script into the tool they install and run themselves.",
]

const stack = [
    "Python", "FastAPI", "Biopython", "NCBI BLAST+ (tblastn)", "NCBI Entrez", "React", "Vite",
    "Tauri", "Rust", "PyInstaller", "pytest", "Playwright", "GitHub Actions", "Docker", "OpenAI API",
]

const next = [
    "A fourth virus (JEV) in the validation set, to test the rules on a flavivirus genome layout.",
    "Variant calls grouped across a whole run, so a lineage-wide substitution is visible without opening each record.",
    "A headless mode for the primer-design pipeline, so a run can be scripted end to end.",
    "Code signing for both platforms, to remove the one security prompt on first launch.",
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

const Shot = ({ src, alt, caption, width = 1600, height = 1000 }) => (
    <figure className="mt-10">
        <div className="rounded-2xl overflow-hidden border border-white/10">
            <Image src={src} alt={alt} width={width} height={height} className="w-full h-auto" priority={false} />
        </div>
        <figcaption className="text-white/40 text-sm mt-3">{caption}</figcaption>
    </figure>
)

const ViraLiftCaseStudy = () => {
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
                <p className="text-accent uppercase tracking-widest text-sm mb-4">Case study · Bioinformatics</p>
                <h1 className="h1 mb-6">ViraLift</h1>
                <p className="text-xl text-white/80 max-w-[820px] mb-6">
                    One standard gene name and one set of coordinates for every viral genome in a GenBank set, annotated or not,
                    named the same way or not. Built for a primer-design pipeline, validated against 2,917 genes, and shipped to
                    the lab as a desktop app.
                </p>
                <p className="text-white/50 text-sm max-w-[820px] mb-10">
                    Status: v0.4.5 for Windows and macOS, in use by the Farm2Vet team at VinUniversity&apos;s Smart Health Center.
                    A manuscript on the method is in preparation.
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
                        href={`${REPO}/releases/latest`}
                        target="_blank"
                        className="inline-flex items-center gap-3 rounded-full border border-accent text-accent hover:bg-accent hover:text-primary font-semibold px-6 py-3 transition"
                    >
                        <BsDownload /> Download the app
                    </Link>
                </div>

                {/* metrics */}
                <ul className="grid grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
                    {metrics.map((m) => (
                        <li key={m.label} className="rounded-2xl bg-[#232329] border border-white/10 p-6">
                            <div className="text-3xl xl:text-4xl font-extrabold text-accent mb-2">{m.value}</div>
                            <p className="text-white/60 text-sm leading-snug">{m.label}</p>
                        </li>
                    ))}
                </ul>

                <Section eyebrow="The problem" title="The same gene, under five different names">
                    <p className="text-white/70 max-w-[860px] mb-8">
                        To design primers for one gene you first need that gene from every genome you have. Pulling ORF5 out of a
                        few hundred PRRSV records from GenBank sounds like a filter; in practice two things get in the way, and
                        both appear in the same download.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {problems.map((p) => (
                            <div key={p.title} className="rounded-2xl bg-[#232329] border border-white/10 p-6">
                                <h3 className="h3 mb-3 text-accent">{p.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed mb-4">{p.body}</p>
                                <p className="text-white/80 text-sm leading-relaxed">{p.fix}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section eyebrow="The tool" title="How a run works">
                    <Flow steps={runFlow} />
                    <Shot
                        src="/assets/work/viralift/results.png"
                        alt="ViraLift results: a records × genes matrix beside the record's genome map"
                        caption="100 PEDV records against two references. Hatched cells were placed by tblastn, orange cells need review, and the record opens beside the matrix."
                    />
                </Section>

                <Section eyebrow="The engine" title="Protein first, then the codons">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {engine.map((point) => (
                            <li key={point} className="flex gap-3 text-white/70">
                                <span className="text-accent mt-[2px]">▹</span>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                    <Shot
                        src="/assets/work/viralift/setup.png"
                        alt="ViraLift setup: query records, references and run options, with the differences between two references"
                        caption="With more than one reference, each record is matched to the closest one. The panel below shows exactly how the two references disagree before the run starts."
                    />
                </Section>

                <Section eyebrow="Validation" title="Measured against 2,917 genes">
                    <p className="text-white/70 max-w-[860px] mb-8">
                        100 annotated records per virus, scored against their own GenBank annotation. A prediction is{" "}
                        <span className="text-white">exact</span> when both boundaries match, and{" "}
                        <span className="text-white">coordinate-only</span> when it is within tolerance (IoU ≥ 0.90, or both ends
                        within 6 bp) with valid codons. Because GenBank annotation is itself heterogeneous, these are estimates
                        against an imperfect ground truth, not a clean benchmark.
                    </p>
                    <div className="overflow-x-auto rounded-2xl border border-white/10 mb-10">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#232329] text-white">
                                <tr>
                                    <th className="p-4">Virus</th>
                                    <th className="p-4">Predictions</th>
                                    <th className="p-4">Exact</th>
                                    <th className="p-4">Accuracy</th>
                                </tr>
                            </thead>
                            <tbody>
                                {validation.map(([virus, n, exact, acc]) => (
                                    <tr key={virus} className="border-t border-white/10 text-white/70">
                                        <td className="p-4 text-white">{virus}</td>
                                        <td className="p-4">{n}</td>
                                        <td className="p-4">{exact}</td>
                                        <td className="p-4">{acc}</td>
                                    </tr>
                                ))}
                                <tr className="border-t border-white/20 font-semibold">
                                    <td className="p-4 text-white">All three</td>
                                    <td className="p-4">2,917</td>
                                    <td className="p-4">2,780</td>
                                    <td className="p-4 text-accent">99.79%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <h3 className="h3 mb-6">What validation actually bought</h3>
                    <p className="text-white/70 max-w-[860px] mb-8">
                        The number is the least interesting part. Running the harness per gene turned it into a debugger: each
                        cluster of failures pointed at one concrete defect, and every fix had to be generic and leakage-free, so it
                        could not be tuning against the answer key.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {foundBugs.map((bug) => (
                            <div key={bug.title} className="rounded-2xl bg-[#232329] border border-white/10 p-6">
                                <h3 className="h3 mb-3">{bug.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{bug.body}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section eyebrow="Beyond lifting" title="What changed, not just where the gene is">
                    <p className="text-white/70 max-w-[860px]">
                        Once every gene is aligned to its reference, the difference between the two proteins is free information.
                        Each gene is compared with its reference gene and the result is listed as substitutions, insertions,
                        deletions, early stops and frameshifts, with the protein drawn as a track so a truncation is visible at a
                        glance. Frameshifts and early stops are flagged in the matrix so a whole run can be filtered down to the
                        records that carry them, and the full list exports as TSV. Everything is relative to the chosen reference,
                        and a difference can be a real mutation or a sequencing error: the tool reports, it does not judge.
                    </p>
                    <Shot
                        src="/assets/work/viralift/gene.png"
                        width={1816}
                        height={1056}
                        alt="ViraLift gene panel: coverage, identity and coordinates beside a variant list with a protein track"
                        caption="ORF3 of a PEDV record: an early stop at residue 145 leaves the protein 80 aa short, a pattern seen in attenuated strains."
                    />
                </Section>

                <Section eyebrow="Human in the loop" title="The names a tool cannot guess">
                    <p className="text-white/70 max-w-[860px]">
                        Alias mapping is the one step that needs judgement, so it is built as a workflow rather than a config file.
                        Unknown names are shown with their position on the reference, which usually settles whether a label is a
                        gene or a sub-part. An optional LLM review proposes mappings in batches, and a person accepts or rejects
                        each one; nothing is applied silently. Every release ships an alias pack, and a user&apos;s own edits are
                        kept separate from it, so an update brings new aliases without overwriting local decisions and conflicts
                        are surfaced for a choice.
                    </p>
                    <Shot
                        src="/assets/work/viralift/aliases.png"
                        alt="ViraLift alias manager: canonical gene names and their aliases on the reference strip"
                        caption="The alias manager: canonical names, their aliases, keyword rules and names that must never become a gene."
                    />
                </Section>

                <Section eyebrow="Delivery" title="From a research script to something a lab installs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {desktop.map((d) => (
                            <div key={d.title} className="rounded-2xl bg-[#232329] border border-white/10 p-6">
                                <h3 className="h3 mb-3 text-accent">{d.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{d.body}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section eyebrow="Collaboration" title="Working with the lab">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {lab.map((item) => (
                            <li key={item} className="flex gap-3 text-white/70">
                                <span className="text-accent mt-[2px]">▹</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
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

                <Section eyebrow="Next" title="What comes next">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {next.map((item) => (
                            <li key={item} className="flex gap-3 text-white/70">
                                <span className="text-accent mt-[2px]">▹</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                <div className="pt-12 border-t border-white/10 flex flex-wrap items-center gap-6 justify-between">
                    <Link href="/work" className="inline-flex items-center gap-2 text-white/60 hover:text-accent transition">
                        <BsArrowLeft /> Back to all projects
                    </Link>
                    <Link
                        href={REPO}
                        target="_blank"
                        className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition"
                    >
                        Read the code and the docs <BsArrowRight />
                    </Link>
                </div>
            </div>
        </motion.div>
    )
}

export default ViraLiftCaseStudy
