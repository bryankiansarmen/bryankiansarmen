import * as GlobalStyled from "../../global.style";
import * as Styled from "./Experience.style";

const experiences = [
  {
    role: "Software Engineer",
    company: "Digital Services Cambridge Limited (ROHQ)",
    location: "Makati, Metro Manila",
    date: "Jan 2025 – Present",
    technologies: ["Java", "Spring Boot", "Apache Camel", "Maven", "Node.js", "Python", "MySQL", "MongoDB", "Elasticsearch", "Redis", "Valkey", "Keycloak", "AWS", "Kubernetes", "Helm", "Docker", "CloudFormation", "GitLab CI/CD"],
    achievements: [
      "Design and maintain REST APIs and Apache Camel integration routes across Java and Spring Boot microservices.",
      "Migrated 10 services to Amazon EKS with Helm and GitLab CI/CD. Upgraded the AWS SDK for Java across 8 services to support IAM Roles for Service Accounts.",
      "Extended a Keycloak SPI to validate credentials and resolve a user’s institution by IP in one API call. Unified access-token claims for Cambridge Core and society logins.",
      "Supported the Cambridge Core rebuild by extending the product schema, fixing ingestion into MongoDB, and backfilling and reindexing book metadata on chapter records.",
      "Resolved checkout, shipping, and search incidents, including an Elasticsearch index at its 15,000-field limit. Built a scheduled S3 export that let Cloudflare rate-limit bot traffic while preserving access for authorized institutions.",
      "Migrated 7 services from Redis to AWS Valkey, upgraded MySQL JDBC across 12 services and utilities, and resolved Dependabot alerts in 6 repositories with regression testing.",
      "Worked with SRE to provision AWS infrastructure with CloudFormation, including S3, SQS, SNS, IAM, and Transfer Family."
    ]
  },
  {
    role: "Software Engineer",
    company: "Marlow Navigation Philippines Inc.",
    location: "Malate, Metro Manila",
    date: "Apr 2023 – Jan 2025",
    technologies: ["Java", "Spring Boot", "Kotlin", "Ktor", "C#", ".NET", "ASP.NET Core", "WinForms", "HikariCP", "PostgreSQL", "MySQL", "Microsoft SQL Server", "Git", "Gradle"],
    achievements: [
      "Built Java, Kotlin, and C# REST APIs for personnel records, meal bookings and entitlements, and dormitory management.",
      "Extended a Windows Forms kiosk used by thousands of people with multi-floor support and faster RFID reads. Automated meal entitlement assignments through a scheduled, rules-based C# job.",
      "Stopped recurring production crashes under load by refactoring object references so the garbage collector could reclaim memory.",
      "Addressed database delays of 3–5 seconds or more with HikariCP connection pooling and PostgreSQL indexes, then extended pooling to other databases.",
      "Led live walkthroughs of the fixes for a team of 10 and helped onboard a new teammate."
    ]
  },
  {
    role: "Data Analyst",
    company: "M Technologies Network and Data Solution",
    location: "Sta. Maria, Bulacan",
    date: "Aug 2022 – Jan 2023",
    technologies: ["Microsoft SQL Server", "SQL Server Integration Services", "ETL Pipelines"],
    achievements: [
      "Optimized SQL Server stored procedures, improving data processing efficiency and reducing system load.",
      "Designed ETL pipelines using SSIS for consistent and reliable data integration.",
      "Analyzed large datasets to generate actionable insights for business decisions.",
      "Implemented data validation rules to ensure integrity across data pipelines."
    ]
  }
];

const Experience = () => {
  return (
    <GlobalStyled.Section id="experience" aria-labelledby="experience-heading" style={{ borderTop: '1px solid rgba(59, 145, 245, 0.12)' }}>
      <GlobalStyled.Container>
        <Styled.HeaderBlock
          initial={{ opacity: 0, y: 20 }}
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
              initial={{ opacity: 0, y: 30 }}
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

        <Styled.EducationSection
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3>Bachelor of Science in Information Systems</h3>
          <p>Immaculate Conception I-College of Arts and Technology &middot; Sta. Maria, Bulacan &middot; June 2022</p>
          <div className="honors">Programmer of the Year &middot; Best in Capstone Project</div>
        </Styled.EducationSection>

      </GlobalStyled.Container>
    </GlobalStyled.Section>
  );
};

export default Experience;
