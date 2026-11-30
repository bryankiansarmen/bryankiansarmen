import * as GlobalStyled from "../../global.style";
import Card from "../Card/Card";
import { motion } from "framer-motion";

import type { PortfolioContent } from "../../content/model";

const Project = ({ projects }: Pick<PortfolioContent, "projects">) => {
  return (
    <GlobalStyled.Section id="project" aria-labelledby="project-heading">
      <GlobalStyled.Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }} data-entrance=""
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
          {projects.map((project) => (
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
