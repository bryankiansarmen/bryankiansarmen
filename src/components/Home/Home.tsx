import { Variants } from "framer-motion";
import * as Styled from "./Home.style";
import * as GlobalStyled from "../../global.style";
import { Mail } from "lucide-react";

import type { PortfolioContent } from "../../content/model";

const Home = ({ profile }: Pick<PortfolioContent, "profile">) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }
    },
  };

  return (
    <Styled.HeroSection id="home" aria-labelledby="hero-title">
      <Styled.HeroInner>
        <Styled.HeroContent
          variants={containerVariants}
          initial="hidden" data-entrance=""
          animate="visible"
        >
          <Styled.HeroTag variants={itemVariants} data-entrance="">
            Available for opportunities
          </Styled.HeroTag>

          <Styled.HeroTitle id="hero-title" variants={itemVariants} data-entrance="">
            {profile.name.split(" ").map((part, index) => <span key={index} style={{ display: "block" }}>{part}{index === 1 && <em className="accent">.</em>}</span>)}
          </Styled.HeroTitle>

          <Styled.HeroRole variants={itemVariants} data-entrance="">
            <span className="label">role_</span>
            <span>Software Engineer · Java &amp; Spring Boot</span>
            <Styled.CursorBlink />
          </Styled.HeroRole>

          <Styled.HeroDescription variants={itemVariants} data-entrance="">{profile.intro}</Styled.HeroDescription>
          {profile.highlights.length > 0 && (
            <Styled.HeroHighlights>{profile.highlights.map(item => <li key={item}>{item}</li>)}</Styled.HeroHighlights>
          )}

          <Styled.ActionGroup variants={itemVariants} data-entrance="">
            {profile.resumeUrl && <GlobalStyled.Button as="a" href="/resume.pdf" download>Download résumé</GlobalStyled.Button>}
            <GlobalStyled.Button as="a" href="#project">View selected work</GlobalStyled.Button>
            <GlobalStyled.Button as="a" href="#contact" style={{ textDecoration: 'none' }} aria-label="Get in touch with me">
              <Mail size={16} style={{ marginRight: "8px" }} aria-hidden="true" /> Get in Touch
            </GlobalStyled.Button>
          </Styled.ActionGroup>
        </Styled.HeroContent>

        <Styled.HeroVisual
          initial={{ opacity: 0, x: 30 }} data-entrance=""
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Styled.CodeWindow>
            <Styled.CodeHeader>
              <span className="traffic">
                <Styled.Dot color="#6a6a68" />
                <Styled.Dot color="#9a9a94" />
                <Styled.Dot color="#c8c8c2" />
              </span>
              <Styled.CodeFilename>bk.spec.json</Styled.CodeFilename>
            </Styled.CodeHeader>
            <Styled.CodeBody>
              <Styled.CodeLine><Styled.Ln>1</Styled.Ln><Styled.Punct>{'{'}</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>2</Styled.Ln>&nbsp;&nbsp;<Styled.Fn>"spec"</Styled.Fn><Styled.Punct>:</Styled.Punct> <Styled.Str>{JSON.stringify(profile.name)}</Styled.Str><Styled.Punct>,</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>3</Styled.Ln>&nbsp;&nbsp;<Styled.Fn>"role"</Styled.Fn><Styled.Punct>:</Styled.Punct> <Styled.Str>"Software Engineer"</Styled.Str><Styled.Punct>,</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>4</Styled.Ln>&nbsp;&nbsp;<Styled.Fn>"stack"</Styled.Fn><Styled.Punct>: [</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>5</Styled.Ln>&nbsp;&nbsp;&nbsp;&nbsp;<Styled.Str>"Java"</Styled.Str><Styled.Punct>,</Styled.Punct> <Styled.Str>"Spring Boot"</Styled.Str><Styled.Punct>,</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>6</Styled.Ln>&nbsp;&nbsp;&nbsp;&nbsp;<Styled.Str>"TypeScript"</Styled.Str><Styled.Punct>,</Styled.Punct> <Styled.Str>"React"</Styled.Str><Styled.Punct>,</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>7</Styled.Ln>&nbsp;&nbsp;&nbsp;&nbsp;<Styled.Str>"Node.js"</Styled.Str><Styled.Punct>,</Styled.Punct> <Styled.Str>"AWS (EKS)"</Styled.Str></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>8</Styled.Ln>&nbsp;&nbsp;<Styled.Punct>],</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>9</Styled.Ln>&nbsp;&nbsp;<Styled.Fn>"experience"</Styled.Fn><Styled.Punct>:</Styled.Punct> <Styled.Str>{JSON.stringify(profile.experience)}</Styled.Str><Styled.Punct>,</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>10</Styled.Ln>&nbsp;&nbsp;<Styled.Fn>openToWork</Styled.Fn><Styled.Punct>:</Styled.Punct> <Styled.Val>true</Styled.Val><Styled.Punct>,</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>11</Styled.Ln>&nbsp;&nbsp;<Styled.Fn>remote</Styled.Fn><Styled.Punct>:</Styled.Punct> <Styled.Val>true</Styled.Val><Styled.Punct>,</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>12</Styled.Ln>&nbsp;&nbsp;<Styled.Fn>base</Styled.Fn><Styled.Punct>:</Styled.Punct> <Styled.Str>{JSON.stringify(profile.location)}</Styled.Str></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>13</Styled.Ln><Styled.Punct>{'}'};</Styled.Punct></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>14</Styled.Ln></Styled.CodeLine>
              <Styled.CodeLine><Styled.Ln>15</Styled.Ln><Styled.Cm>// ready to ship great things</Styled.Cm></Styled.CodeLine>
            </Styled.CodeBody>
          </Styled.CodeWindow>
        </Styled.HeroVisual>
      </Styled.HeroInner>
    </Styled.HeroSection>
  );
};

export default Home;
