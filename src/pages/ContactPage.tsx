import React from 'react';
import styled from 'styled-components';
import { AmbientSphere } from '../components/AmbientSphere';

const PageWrapper = styled.main`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: calc(100svh - 190px);
  padding: 116px 48px 46px;
  color: #151519;
  background: #ffffff;

  @media (max-width: 640px) {
    padding: 92px 20px 52px;
  }
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: 700px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: clamp(32px, 6vw, 48px);
  font-weight: 700;
  letter-spacing: -1px;
  color: #151519;
  margin-bottom: 32px;
`;

const Text = styled.p`
  font-size: 18px;
  font-weight: 300;
  line-height: 1.7;
  color: #595961;
  margin-bottom: 20px;
`;

const EmailLink = styled.a`
  color: #45358b;
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-decoration-color: #d5cbea;
  text-underline-offset: 4px;
  font-weight: 500;
  transition:
    color 0.2s ease,
    text-decoration-color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: #151519;
    text-decoration-color: #6850aa;
  }
`;

export const ContactPage: React.FC = () => {
  return (
    <PageWrapper data-light-page data-contactpage>
      <AmbientSphere />
      <Container>
        <Title>Contact</Title>
        <Text>Yulia Krivorotko</Text>
        <Text>
          Have a project in mind? I'd love to hear about it. Reach out and let's talk about how I
          can help your business grow.
        </Text>
        <Text>
          Email:{' '}
          <EmailLink href="mailto:juliya.krivorotko@gmail.com">
            juliya.krivorotko@gmail.com
          </EmailLink>
        </Text>
        <Text>
          Phone: <EmailLink href="tel:+14033692188">+1 (403) 369-2188</EmailLink>
        </Text>
      </Container>
    </PageWrapper>
  );
};
