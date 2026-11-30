import * as GlobalStyled from "../../global.style";
import * as Styled from "./Experience.style";

import type { PortfolioContent } from "../../content/model";

const Experience = ({ experiences, education, certifications }: PortfolioContent) => {
  return (
    <GlobalStyled.Section id="experience" aria-labelledby="experience-heading" style={{ borderTop: '1px solid rgba(59, 145, 245, 0.12)' }}>
      <GlobalStyled.Container>
        <Styled.HeaderBlock
          initial={{ opacity: 0, y: 20 }} data-entrance=""
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <GlobalStyled.SectionLabel>Career <span className="ref">03</span></GlobalStyled.SectionLabel>
          <GlobalStyled.SectionHeader id="experience-heading">Where I've worked.</GlobalStyled.SectionHeader>
        </Styled.HeaderBlock>

        <Styled.Timeline>
          {experiences.map((exp, index) => (
            <Styled.TimelineItem
              key={index}
              data-index={String(index + 1).padStart(2, '0')}
              initial={{ opacity: 0, y: 30 }} data-entrance=""
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Styled.TimelineDot />
              <Styled.ExpPeriod>{exp.date}</Styled.ExpPeriod>
              <Styled.ExpRole>{exp.role}</Styled.ExpRole>
              <Styled.ExpCompany>{exp.company} · {exp.location}</Styled.ExpCompany>
              <Styled.ExpDesc>
                <ul>
                  {exp.achievements.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </Styled.ExpDesc>
              <Styled.ExpTags>
                {exp.technologies.map(tech => (
                  <Styled.TechTag key={tech}>{tech}</Styled.TechTag>
                ))}
              </Styled.ExpTags>
            </Styled.TimelineItem>
          ))}
        </Styled.Timeline>

        {education.map(entry => (
          <Styled.EducationSection key={entry.title}>
            <h3>{entry.title}</h3>
            <p>{entry.institution} · {entry.location} · {entry.date}</p>
            <div className="honors">{entry.honors.join(" · ")}</div>
          </Styled.EducationSection>
        ))}
        {certifications.length > 0 && <Styled.EducationSection>
          <h3>Certifications</h3>
          {certifications.map(entry => <p key={entry.title}>{entry.title} · {entry.issuer}{entry.date && (" · " + entry.date)}{entry.url && <> · <a href={entry.url}>Verify credential</a></>}</p>)}
        </Styled.EducationSection>}

      </GlobalStyled.Container>
    </GlobalStyled.Section>
  );
};

export default Experience;
