import React from 'react';
import styled, { keyframes } from 'styled-components';
import aerLogo from '../assets/logos/aer.png';
import bayerLogo from '../assets/logos/bayer.svg';
import lodgeLinkLogo from '../assets/logos/lodgelink.svg';
import verbLogo from '../assets/logos/verb.svg';
import { socialProfiles } from '../data/socialProfiles';

const circleDrift = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) rotate(-12deg); }
  50% { transform: translate3d(-24px, 18px, 0) rotate(6deg); }
`;

const PageWrapper = styled.main`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 94px 48px 30px;
  overflow: hidden;
  isolation: isolate;
  color: #151519;
  background: #ffffff;

  @media (max-width: 640px) {
    padding: 92px 20px 52px;
  }
`;

// Decorative only: outside the document flow and always below interactive content.
const AmbientCircle = styled.svg`
  position: absolute;
  z-index: 0;
  top: 46px;
  right: calc(50% - 760px);
  width: 520px;
  height: 520px;
  pointer-events: none;
  user-select: none;
  opacity: 0.46;
  transform: rotate(-12deg);
  animation: ${circleDrift} 32s ease-in-out infinite;

  @media (max-width: 640px) {
    top: 78px;
    right: -100px;
    width: 260px;
    height: 260px;
    opacity: 0.48;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Content = styled.div`
  position: relative;
  z-index: 1;
  max-width: 960px;
  text-align: center;
`;

const Kicker = styled.p`
  margin-bottom: 20px;
  color: #62626b;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const Headline = styled.h1`
  margin-bottom: 24px;
  color: #151519;
  font-size: clamp(32px, 4.5vw, 56px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -1.8px;

  span {
    color: #35313e;
  }
`;

const Subtitle = styled.p`
  max-width: 620px;
  margin: 0 auto;
  color: #595961;
  font-size: clamp(16px, 2vw, 20px);
  font-weight: 300;
  line-height: 1.65;
`;

const ProfileLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 26px;
`;

const ProfileLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 42px;
  padding: 10px 16px;
  border: 1px solid #d5d5dc;
  border-radius: 999px;
  color: #202024;
  background: #ffffff;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;

  &:hover,
  &:focus-visible {
    color: #45358b;
    border-color: #7965bc;
    background: #f4f1fc;
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid #6850aa;
    outline-offset: 3px;
  }
`;

const CompaniesSection = styled.section`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1080px;
  margin-top: 34px;
  padding-top: 20px;
  border-top: 1px solid #dedee3;
`;

const CompaniesHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;
  text-align: left;

  @media (max-width: 620px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
`;

const CompaniesTitle = styled.h2`
  color: #151519;
  font-size: clamp(24px, 3vw, 38px);
  font-weight: 600;
  letter-spacing: -0.035em;
`;

const CompaniesHint = styled.p`
  color: #62626b;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
`;

const CompanyList = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid #dedee3;
`;

const CompanyLink = styled.a<{ $mobileOrder: number }>`
  min-height: 78px;
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 170px 28px;
  align-items: center;
  gap: 22px;
  padding: 10px 8px;
  border-bottom: 1px solid #dedee3;
  color: #202024;
  transition: padding 0.25s ease, background 0.25s ease;

  &:hover {
    padding-right: 18px;
    padding-left: 18px;
    color: #45358b;
    background: #f7f5fc;
  }

  &:hover > span:last-child {
    transform: translate(4px, -4px);
  }

  &:focus-visible {
    outline: 2px solid #6850aa;
    outline-offset: -2px;
  }

  @media (max-width: 620px) {
    order: ${(p) => p.$mobileOrder};
    min-height: 82px;
    grid-template-columns: minmax(0, 1fr) 104px;
    gap: 14px;
    padding: 14px 4px;
  }
`;

const CompanyNumber = styled.span`
  color: #62626b;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;

  @media (max-width: 620px) {
    display: none;
  }
`;

const CompanyName = styled.span`
  font-size: clamp(19px, 2.3vw, 30px);
  font-weight: 500;
  letter-spacing: -0.035em;
  text-align: left;
`;

const LogoFrame = styled.span`
  width: 170px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  justify-self: end;
  padding: 11px 18px;
  border-radius: 8px;
  background: #f5f5f7;

  @media (max-width: 620px) {
    width: 112px;
    height: 56px;
    padding: 9px 12px;
  }
`;

const CompanyLogo = styled.img`
  width: 100%;
  max-width: 138px;
  height: 38px;
  object-fit: contain;

  &.bayer {
    width: 52px;
    height: 44px;
  }
`;

const CompanyArrow = styled.span`
  justify-self: end;
  color: #62626b;
  font-size: 20px;
  transition: transform 0.2s ease;

  @media (max-width: 620px) {
    display: none;
  }
`;

const companies = [
  { name: 'LodgeLink', url: 'https://www.lodgelink.com/', logo: lodgeLinkLogo, mobileOrder: 2 },
  { name: 'Alberta Energy Regulator', url: 'https://www.aer.ca/', logo: aerLogo, mobileOrder: 1 },
  { name: 'VERB Interactive', url: 'https://www.verbinteractive.com/', logo: verbLogo, mobileOrder: 3 },
  { name: 'Bayer', url: 'https://www.bayer.com/', logo: bayerLogo, className: 'bayer', mobileOrder: 4 },
];

export const HomePage: React.FC = () => {
  return (
    <PageWrapper data-homepage>
      <AmbientCircle
        data-home-orb
        viewBox="0 0 520 520"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="home-circle-colour" x1="70" y1="60" x2="440" y2="460" gradientUnits="userSpaceOnUse">
            <stop stopColor="#aa87e7" />
            <stop offset="0.45" stopColor="#80c9d4" />
            <stop offset="1" stopColor="#d3a0d6" />
          </linearGradient>
        </defs>
        <g stroke="url(#home-circle-colour)" strokeWidth="0.8">
          <circle cx="260" cy="260" r="218" />
          {Array.from({ length: 15 }, (_, index) => (
            <ellipse key={`meridian-${index}`} cx="260" cy="260" rx={14 + index * 14} ry="218" />
          ))}
          {Array.from({ length: 13 }, (_, index) => (
            <ellipse key={`orbit-${index}`} cx="260" cy="260" rx="218" ry={12 + index * 16} transform="rotate(-32 260 260)" />
          ))}
        </g>
      </AmbientCircle>
      <Content>
        <Kicker>Senior Software Engineer · Calgary, Canada</Kicker>
        <Headline>
          I Build <span>Custom Website Solutions</span> That Help Your Business Grow
        </Headline>
        <Subtitle>
          Turning ideas into elegant, high-performance digital experiences.
        </Subtitle>
        <ProfileLinks aria-label="Professional profiles">
          <ProfileLink
            href={socialProfiles.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </ProfileLink>
          <ProfileLink
            href={socialProfiles.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </ProfileLink>
        </ProfileLinks>
      </Content>

      <CompaniesSection aria-labelledby="companies-title">
        <CompaniesHeader>
          <CompaniesTitle id="companies-title">Companies I’ve Worked At</CompaniesTitle>
          <CompaniesHint>Explore experience</CompaniesHint>
        </CompaniesHeader>
        <CompanyList>
          {companies.map((company, index) => (
            <CompanyLink
              key={company.name}
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${company.name} website`}
              $mobileOrder={company.mobileOrder}
            >
              <CompanyNumber>0{index + 1}</CompanyNumber>
              <CompanyName>{company.name}</CompanyName>
              <LogoFrame>
                <CompanyLogo
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className={company.className}
                />
              </LogoFrame>
              <CompanyArrow aria-hidden="true">↗</CompanyArrow>
            </CompanyLink>
          ))}
        </CompanyList>
      </CompaniesSection>
    </PageWrapper>
  );
};
