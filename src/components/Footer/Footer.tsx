import type { PortfolioContent } from "../../content/model";
import * as Styled from "./Footer.style";

const Footer = ({ profile }: Pick<PortfolioContent, "profile">) => {
  return (
    <Styled.Footer role="contentinfo">
      <Styled.FooterText>{profile.name} — {profile.headline}</Styled.FooterText>
      <Styled.FooterCopy>© {new Date().getFullYear()} — Designed & built</Styled.FooterCopy>
    </Styled.Footer>
  );
};

export default Footer;
