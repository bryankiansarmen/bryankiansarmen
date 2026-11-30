import * as GlobalStyled from "../../global.style";
import Card from "../Card/Card";
import { motion } from "framer-motion";

const projectsData = [
  {
    title: "CashCast",
    description: "A browser-based tool that turns accounts receivable aging CSVs into 13-week cash forecasts and compares monthly spending against budget.",
    implementation: "A deterministic TypeScript engine models three collection scenarios with editable assumptions. Five reconciliation checks gate forecast display, and imported records stay in browser memory.",
    techStack: ["TypeScript", "React", "Vite", "Recharts", "PapaParse", "Vitest", "Playwright", "fast-check", "GitHub Actions"],
    repositories: [{ label: "source code", href: "https://github.com/bryankiansarmen/cashcast" }],
    demoLink: "https://bryankiansarmen.github.io/cashcast/"
  },
  {
    title: "MiniBoard",
    description: "A real-time Kanban app with shared workspaces, expiring invites, live presence, and card-level collaboration.",
    implementation: "Fractional ordering and optimistic updates keep drag-and-drop responsive. Supabase streams board changes, and PostgreSQL row-level security scopes access by workspace membership.",
    techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Zustand", "dnd-kit", "Vitest", "Playwright"],
    repositories: [{ label: "source code", href: "https://github.com/bryankiansarmen/mini-board" }],
    demoLink: "https://mini-board.vercel.app"
  },
  {
    title: "Quick Reserve",
    description: "An hourly venue marketplace with server-rendered search, Stripe checkout, and seller dashboards.",
    implementation: "A PostgreSQL partial unique index enforces one active booking per slot. A cancellation transaction releases the slot, and a standalone Express service verifies Stripe signatures and repairs slot state on webhook replay.",
    techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Zod", "Stripe", "Express", "Resend", "Docker", "Vitest"],
    repositories: [
      { label: "web app repository", href: "https://github.com/bryankiansarmen/quick-reserve-web" },
      { label: "webhook service repository", href: "https://github.com/bryankiansarmen/quick-reserve-webhook-service" }
    ],
    demoLink: "https://quick-reserve-psi.vercel.app"
  },
  {
    title: "DocuQuery",
    description: "A document-grounded question-answering app with asynchronous PDF indexing and persistent chat history.",
    implementation: "A Redis Streams worker extracts and indexes PDF text. Chroma Cloud fuses dense and sparse retrieval results, while exact and semantic caches support answer reuse before calling OpenRouter.",
    techStack: ["Python", "FastAPI", "React Router", "TypeScript", "PyMuPDF", "Redis Streams", "Chroma Cloud", "MongoDB", "OpenRouter", "Docker", "pytest"],
    repositories: [
      { label: "API repository", href: "https://github.com/bryankiansarmen/docuquery-api" },
      { label: "web app repository", href: "https://github.com/bryankiansarmen/docuquery-web" }
    ],
    demoLink: "https://docuquery-web.vercel.app"
  }
];

const Project = () => {
  return (
    <GlobalStyled.Section id="project" aria-labelledby="project-heading">
      <GlobalStyled.Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <GlobalStyled.SectionLabel>Selected work <span className="ref">04</span></GlobalStyled.SectionLabel>
          <GlobalStyled.SectionHeader id="project-heading">Things I've built.</GlobalStyled.SectionHeader>
          <GlobalStyled.SectionDesc>
            Personal projects spanning cash-flow forecasting, real-time
            collaboration, marketplace payments, and retrieval-augmented generation.
          </GlobalStyled.SectionDesc>
        </motion.div>
        <GlobalStyled.SectionContent style={{ marginTop: '3.5rem' }}>
          {projectsData.map((project) => (
            <Card
              key={project.title}
              {...project}
            />
          ))}
        </GlobalStyled.SectionContent>
      </GlobalStyled.Container>
    </GlobalStyled.Section>
  );
};

export default Project;
