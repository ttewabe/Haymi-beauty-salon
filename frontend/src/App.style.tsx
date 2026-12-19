import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
    background: transparent;
    border: 0;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  img,
  svg {
    display: block;
  }

  ul,
  ol {
    list-style: none;
  }

  section {
    scroll-margin-top: 80px;
  }
`;

export const AppShell = styled.div`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
`;

export const AppMain = styled.main`
  flex-grow: 1;
`;
