import React from "react";
import * as Styled from "./Card.style";
import { ExternalLink, Github } from "lucide-react";

interface CardProps {
  title: string;
  description: string;
  implementation: string;
  techStack: string[];
  repositories: { label: string; href: string }[];
  demoLink?: string;
}

const Card: React.FC<CardProps> = React.memo(({
  title,
  description,
  implementation,
  techStack,
  repositories,
  demoLink
}) => {
  return (
    <Styled.CardContainer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
      whileHover="hover"
    >
      <Styled.CardContent>
        <Styled.CardHeader>
          <Styled.CardTitle>{title}</Styled.CardTitle>
          <Styled.CardLinks>
            {repositories.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} ${label} on GitHub`} title={label}>
                <Github size={20} aria-hidden="true" />
              </a>
            ))}
            {demoLink && (
              <a href={demoLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} live demo`}>
                <ExternalLink size={20} aria-hidden="true" />
              </a>
            )}
          </Styled.CardLinks>
        </Styled.CardHeader>

        <Styled.CardBody>
          <Styled.DataBlock>{description}</Styled.DataBlock>
          <Styled.DataBlock className="highlight">
            <strong>Implementation</strong> {implementation}
          </Styled.DataBlock>
        </Styled.CardBody>

        <Styled.TechStack>
          {techStack.map(tech => (
            <Styled.Badge key={tech}>{tech}</Styled.Badge>
          ))}
        </Styled.TechStack>
      </Styled.CardContent>
      
      {/* Decorative overlay for hover interaction */}
      <Styled.HoverOverlay 
        variants={{
          hover: { opacity: 1 }
        }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
    </Styled.CardContainer>
  );
});

export default Card;
