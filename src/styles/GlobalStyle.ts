import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    width: 100%;
    min-height: 100vh;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #ffffff;
    background: #0a0a0a;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  #root {
    min-height: 100vh;
  }

  /* Keep the light palette on the homepage, including its shared page chrome. */
  body:has(main[data-homepage]) {
    color: #151519;
    background: #ffffff;
    color-scheme: light;
    --home-ink: #151519;
    --home-muted: #595961;
    --home-secondary: #62626b;
    --home-rule: #dedee3;
    --home-nav: rgba(255, 255, 255, 0.94);
    --home-footer: #f7f7f9;
    --home-accent: #45358b;
    --home-focus: #6850aa;
    --home-chat: #202024;
    --home-chat-shadow: rgba(21, 21, 25, 0.15);
  }

  body:has(main[data-homepage]) a:focus-visible {
    outline: 2px solid var(--home-focus);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    body:has(main[data-homepage]) a,
    body:has(main[data-homepage]) a span,
    body:has(main[data-homepage]) a strong,
    body:has(main[data-homepage]) button {
      transition: none;
    }
  }
`;
