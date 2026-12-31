import { createGlobalStyle } from 'styled-components';

export default createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  /* A faint planning grid behind the panels. */
  body {
    background-image: radial-gradient(${props => props.theme.colors.dots} 1.2px, transparent 1.2px);
    background-size: 26px 26px;
  }

  /* A navigation arrow that turns amber and marks a milestone over anything clickable. */
  @media (pointer: fine) {
    html, body {
      cursor: url('/cursors/arrow.png') 2 2, auto;
      cursor: image-set(url('/cursors/arrow.png') 1x, url('/cursors/arrow@2x.png') 2x) 2 2, auto;
    }

    a, button, summary, [role='switch'], [role='option'], .react-switch-handle {
      cursor: url('/cursors/milestone.png') 2 2, pointer !important;
      cursor: image-set(url('/cursors/milestone.png') 1x, url('/cursors/milestone@2x.png') 2x) 2 2, pointer !important;
    }
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  .project-links a {
    display: inline-flex !important;
    align-items: center;
    gap: 0.45rem;
    margin: 0 !important;
    padding: 0.4rem 0.9rem;
    border: 1px solid ${props => props.theme.colors.border};
    border-radius: 999px;
    background: ${props => props.theme.colors.panel};
    color: ${props => props.theme.colors.text};
    font-size: 0.88rem;
    font-weight: 600;
    transition: border-color 0.25s ease;

    &:hover {
      border-color: ${props => props.theme.colors.text};
      opacity: 1;
    }
  }

  .project-links a.main-link {
    padding: 0.6rem 1.25rem;
    border-color: ${props => props.theme.colors.accent};
    background: ${props => props.theme.colors.accent};
    color: #FFFFFF;
    font-size: 0.95rem;
  }

  .arrow {
    transition: transform 0.3s cubic-bezier(0.2, 0, 0, 1);
  }

  a:hover > .arrow, a:hover > span > .arrow {
    transform: translate(2px, -2px);
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.3px;
  }

  h1 {
    font-size: clamp(2.25rem, 7vw, 3.5rem);
    margin: 1rem 0;
  }

  h2 {
    font-size: clamp(1.75rem, 4.5vw, 2.5rem);
    margin: 1.5rem 0 1rem;
  }

  h3 {
    font-size: 1.75rem;
    margin: 1rem 0 0.75rem;
  }

  h4 {
    font-size: 1.25rem;
    margin: 0.75rem 0;
  }

  h5 {
    font-size: 1.1rem;
    margin: 0.5rem 0;
  }

  p {
    margin: 0.75rem 0;
    color: ${props => props.theme.colors.textSecondary};
  }

  a {
    color: ${props => props.theme.colors.link};
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.7;
    }
  }

  button {
    font-family: inherit;
    font-weight: 500;
    border-radius: 12px;
    transition: all 0.2s ease;
    cursor: pointer;
  }

  .btn-primary {
    background: ${props => props.theme.colors.accent};
    color: white;
    padding: 0.75rem 1.5rem;
    border: none;

    &:hover {
      opacity: 0.8;
    }
  }

  code {
    font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
    background: ${props => props.theme.colors.surface};
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.9rem;
  }

  ul, ol {
    margin-left: 1.5rem;
  }

  li {
    margin: 0.5rem 0;
  }

  /* Navigation: translucent, follows the theme. */
  .navbar {
    background: ${props => props.theme.title === 'dark' ? 'rgba(22, 22, 23, 0.8)' : 'rgba(255, 255, 255, 0.8)'};
    border-bottom: 1px solid ${props => props.theme.colors.border};
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    backdrop-filter: saturate(180%) blur(20px);
  }

  .navbar .nav-link {
    margin: 0 0.15rem;
    padding: 0.3rem 0.9rem !important;
    border-radius: 999px;
    transition: background-color 0.25s ease, color 0.25s ease;

    &:hover {
      opacity: 1;
      color: ${props => props.theme.colors.text} !important;
    }

    &.active {
      background: ${props => props.theme.title === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.06)'};
      color: ${props => props.theme.colors.text} !important;
    }
  }

  section[id] { scroll-margin-top: 84px; }

  /* Shortcuts to the sections of a page, on screens with room for them. */
  .nav-entry { position: relative; }
  .submenu {
    position: absolute;
    top: 100%;
    left: 50%;
    padding-top: 0.7rem;
    visibility: hidden;
    opacity: 0;
    transform: translate(-50%, -6px);
    transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.2, 0, 0, 1), visibility 0.2s;

    &.open { visibility: visible; opacity: 1; transform: translate(-50%, 0); }
    ul {
      margin: 0;
      padding: 0.4rem;
      border: 1px solid ${props => props.theme.colors.border};
      border-radius: 16px;
      background: ${props => props.theme.colors.panel};
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.16);
      list-style: none;
    }
    li { margin: 0; }
    a {
      display: block;
      padding: 0.5rem 0.9rem;
      border-radius: 10px;
      color: ${props => props.theme.colors.textSecondary};
      font-size: 0.95rem;
      white-space: nowrap;

      &:hover, &:focus-visible { opacity: 1; background: ${props => props.theme.title === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}; color: ${props => props.theme.colors.text}; }
      &:focus-visible { outline-offset: -3px; }
    }

    @media (max-width: 767.98px) { display: none; }
  }

  .theme-toggle svg {
    color: ${props => props.theme.colors.textSecondary};
  }

  .search-button {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: ${props => props.theme.colors.textSecondary};

    &:hover {
      background: ${props => props.theme.title === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.06)'};
      color: ${props => props.theme.colors.text};
    }
  }

  /* The first stop of the keyboard, unseen until then. */
  .skip {
    position: fixed;
    z-index: 2000;
    top: 0.6rem;
    left: 0.6rem;
    padding: 0.6rem 1.2rem;
    border-radius: 10px;
    background: ${props => props.theme.colors.text};
    color: ${props => props.theme.colors.panel};
    font-weight: 600;

    &:not(:focus) { transform: translateY(-200%); }
    &:hover { opacity: 1; }
  }

  /* Links inside a text are underlined, so they do not depend on colour. */
  main :is(.lead, .article, [role='status'], dd) > a, main .content li > a, main .columns li > a, main .certifications a { text-decoration: underline; text-underline-offset: 0.18em; text-decoration-thickness: 1px; }

  /* The visitor paused the animations in the footer. */
  html.still { scroll-behavior: auto; }
  .still *, .still *::before, .still *::after { animation: none !important; transition: none !important; }

  .navbar .navbar-brand { display: inline-flex; align-items: center; gap: 0.6rem; }
  .navbar .logo .inner { stroke: ${props => props.theme.colors.accent}; }
  /* On the smallest phones, the bar still fits in one row. */
  @media (max-width: 360px) {
    .navbar .navbar-brand { margin-right: 2px; }
    .navbar .nav-tools { gap: 3px !important; }
  }
  .navbar .logo .foot { fill: ${props => props.theme.colors.accent}; }

  /* On paper everything is in its final state, with the colours of the bars and without the controls. */
  @media print {
    *, *::before, *::after { animation: none !important; transition: none !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    body { background: #fff !important; }
    .skip, .theme-toggle, .search-button, .navbar-toggler, footer, form, .globe, .copy, .stop { display: none !important; }
    .navbar { position: static !important; }
    /* The light behind the name would print as a black box. */
    h1 span { background: none !important; -webkit-text-fill-color: currentColor !important; }
    h2, h3, .job-meta { break-after: avoid; }
    li, figure, .project, .job-meta, .media a { break-inside: avoid; }
    /* Browsers cut grids and hidden overflow between two sheets. */
    .bento { display: block !important; }
    .project { overflow: visible !important; margin-bottom: 1.5rem; }
    .project .project-preview { height: auto !important; max-height: 260px; }
    #me img { max-width: 260px; height: auto; }
    .row-band { overflow: visible !important; -webkit-mask-image: none !important; mask-image: none !important; }
    .row-band ul { flex: 1 1 auto !important; flex-wrap: wrap; }
  }

  /* Windows high contrast removes background colours, and here they carry information. */
  @media (forced-colors: active) {
    .shape, .track, .track > div, .logo, .chart rect, figcaption span::before { forced-color-adjust: none; }
  }

  [tabindex='-1']:focus { outline: none; }

  :focus-visible {
    outline: 3px solid ${props => props.theme.colors.link};
    outline-offset: 3px;
  }

  /* Theme change: only the circular reveal moves, see App.tsx. */
  .theme-change *, .theme-change body {
    transition: none !important;
  }

  .theme-change::view-transition-old(root),
  .theme-change::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }

  .filtering .project {
    view-transition-name: var(--card);
  }

  ::view-transition-group(*) {
    animation-duration: 0.45s;
    animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
  }

  .found {
    animation: found 2.4s ease !important;
  }

  @keyframes found {
    15%, 60% { box-shadow: 0 0 0 3px ${props => props.theme.colors.accent}; }
  }

  @keyframes rise {
    from { opacity: 0; translate: 0 28px; }
  }

  @keyframes fill {
    from { transform: scaleX(0); }
  }

  @keyframes flow {
    to { stroke-dashoffset: -12; }
  }

  @keyframes turn {
    to { transform: rotate(360deg); }
  }

  @keyframes recede {
    to { opacity: 0.15; scale: 0.94; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .page {
      animation: rise 0.5s cubic-bezier(0.05, 0.7, 0.1, 1);
    }

    @supports (animation-timeline: view()) {
      .reveal {
        animation: rise linear both;
        animation-timeline: view();
        animation-range: entry 0px entry 200px;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
