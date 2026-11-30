import * as GlobalStyled from "../../global.style";
import * as Styled from "./About.style";
import bkPhoto from "../../assets/bk.jpg?url";
import { SiPostgresql, SiDocker, SiSpringboot, SiKotlin, SiKubernetes, SiAmazonaws, SiCsharp, SiDotnet, SiJavascript, SiNodedotjs, SiMysql, SiKtor, SiMicrosoftsqlserver, SiElasticsearch, SiRedis, SiJenkins, SiGit, SiMongodb, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiVite, SiExpress, SiFastapi, SiSupabase, SiReactrouter, SiVercel, SiRender, SiGitlab, SiGithubactions, SiKeycloak, SiOpenid, SiDependabot, SiApachemaven, SiGradle, SiJunit5, SiVitest, SiPytest, SiPlaywright, SiPostman, SiGrafana, SiPrometheus, SiSentry, SiJira, SiConfluence, SiGithubcopilot, SiAnthropic } from "react-icons/si";
import { FaJava, FaPython, FaDatabase } from "react-icons/fa";
import { DatabaseZap, LineChart, Workflow, Plug, Shuffle, FlaskConical, Accessibility, Brain, Search, Merge, Cloud, Sparkles, RefreshCw, Users, Columns } from "lucide-react";
import { motion } from "framer-motion";

import type { PortfolioContent } from "../../content/model";

const icons: Record<string, JSX.Element> = {
  "Java": <FaJava />,
  "TypeScript": <SiTypescript />,
  "JavaScript": <SiJavascript />,
  "Python": <FaPython />,
  "Kotlin": <SiKotlin />,
  "C#": <SiCsharp />,
  "SQL": <FaDatabase />,
  "Spring Boot": <SiSpringboot />,
  "Apache Camel": <Workflow />,
  "Node.js": <SiNodedotjs />,
  "Express": <SiExpress />,
  "FastAPI": <SiFastapi />,
  "Ktor": <SiKtor />,
  ".NET": <SiDotnet />,
  "ASP.NET Core": <SiDotnet />,
  "React": <SiReact />,
  "Next.js App Router": <SiNextdotjs />,
  "React Router": <SiReactrouter />,
  "Vite": <SiVite />,
  "Tailwind CSS": <SiTailwindcss />,
  "Recharts": <LineChart />,
  "PostgreSQL": <SiPostgresql />,
  "MySQL": <SiMysql />,
  "MongoDB": <SiMongodb />,
  "Redis": <SiRedis />,
  "Valkey": <DatabaseZap />,
  "Microsoft SQL Server": <SiMicrosoftsqlserver />,
  "Elasticsearch": <SiElasticsearch />,
  "Supabase": <SiSupabase />,
  "JDBC": <Plug />,
  "HikariCP": <Plug />,
  "AWS (EKS)": <SiAmazonaws />,
  "Kubernetes": <SiKubernetes />,
  "Helm": <SiKubernetes />,
  "AWS CloudFormation": <Cloud />,
  "Docker": <SiDocker />,
  "Vercel": <SiVercel />,
  "Render": <SiRender />,
  "ETL pipelines": <Workflow />,
  "Data modeling": <FaDatabase />,
  "Data standardization": <Shuffle />,
  "Data validation": <FlaskConical />,
  "Data quality": <FlaskConical />,
  "Keycloak SPIs": <SiKeycloak />,
  "OAuth / OIDC": <SiOpenid />,
  "Dependabot": <SiDependabot />,
  "GitLab CI/CD": <SiGitlab />,
  "GitHub Actions": <SiGithubactions />,
  "GitHub Pages": <Cloud />,
  "Jenkins": <SiJenkins />,
  "Maven": <SiApachemaven />,
  "Gradle": <SiGradle />,
  "JUnit": <SiJunit5 />,
  "Mockito": <FlaskConical />,
  "Vitest": <SiVitest />,
  "pytest": <SiPytest />,
  "Playwright": <SiPlaywright />,
  "Postman": <SiPostman />,
  "fast-check": <Shuffle />,
  "axe-core": <Accessibility />,
  "Grafana": <SiGrafana />,
  "Prometheus": <SiPrometheus />,
  "Sentry": <SiSentry />,
  "RAG": <Brain />,
  "Hybrid search": <Search />,
  "Reciprocal Rank Fusion": <Merge />,
  "Chroma Cloud": <Cloud />,
  "OpenRouter": <Sparkles />,
  "Git": <SiGit />,
  "Jira": <SiJira />,
  "Confluence": <SiConfluence />,
  "Claude Code": <SiAnthropic />,
  "Codex": <Sparkles />,
  "GitHub Copilot": <SiGithubcopilot />,
  "Agile": <RefreshCw />,
  "Scrum": <Users />,
  "Kanban": <Columns />
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const About = ({ profile, skills }: Pick<PortfolioContent, "profile" | "skills">) => {
  return (
    <GlobalStyled.Section id="about" aria-labelledby="about-heading">
      <GlobalStyled.Container>
        <Styled.AboutLayout as={motion.div} variants={containerVariants} initial="hidden" data-entrance="" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>

          {/* Left: Photo placeholder */}
          <Styled.ImageWrap as={motion.div} variants={itemVariants} data-entrance="">
            <Styled.PhotoPlaceholder>
              <Styled.PhotoImg src={bkPhoto} loading="lazy" alt={profile.name} />
              <Styled.PhotoCorner />
              <Styled.PhotoAccent />
            </Styled.PhotoPlaceholder>
          </Styled.ImageWrap>

          {/* Right: About text */}
          <motion.div variants={itemVariants} data-entrance="">
            <GlobalStyled.SectionLabel>About me <span className="ref">01</span></GlobalStyled.SectionLabel>
            <GlobalStyled.SectionHeader id="about-heading">
              Backend engineering for production systems.
            </GlobalStyled.SectionHeader>

            <Styled.AboutText>{profile.summary}</Styled.AboutText>
          </motion.div>

        </Styled.AboutLayout>

        {/* Skills Categories Section */}
        <Styled.SkillsSection>
          <motion.div variants={itemVariants} initial="hidden" data-entrance="" whileInView="visible" viewport={{ once: true }}>
            <GlobalStyled.SectionLabel>Tech stack <span className="ref">02</span></GlobalStyled.SectionLabel>
            <GlobalStyled.SectionHeader>Tools I work with.</GlobalStyled.SectionHeader>
          </motion.div>

          <Styled.SkillsCategoryGrid>
            {skills.map((category, i) => (
              <Styled.SkillCategoryCard
                key={category.name}
                initial={{ opacity: 0, y: 20 }} data-entrance=""
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Styled.SkillCatHeader>
                  <Styled.SkillCatName>{category.name}</Styled.SkillCatName>
                  <Styled.SkillRef>[{String(i + 1).padStart(2, '0')}]</Styled.SkillRef>
                </Styled.SkillCatHeader>
                <Styled.SkillTagList>
                  {category.skills.map(skill => (
                    <Styled.SkillTag key={skill.name}>
                      <span aria-hidden="true" style={{ display: "inline-flex" }}>{icons[skill.name]}</span>
                      <span>{skill.name}</span>
                    </Styled.SkillTag>
                  ))}
                </Styled.SkillTagList>
              </Styled.SkillCategoryCard>
            ))}
          </Styled.SkillsCategoryGrid>
        </Styled.SkillsSection>

      </GlobalStyled.Container>
    </GlobalStyled.Section>
  );
};

export default About;
