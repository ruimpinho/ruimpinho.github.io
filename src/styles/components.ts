import styled, { css } from 'styled-components';

const panel = css`
  padding: clamp(1.5rem, 4vw, 3.5rem);
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 28px;
  background: ${props => props.theme.colors.panel};
  scroll-margin-top: 84px;

  @media (max-width: 768px) {
    margin-inline: -0.75rem;
    padding: 1.75rem 1rem;
    border-radius: 22px;
  }
`;

export const Panel = styled.section`${panel}`;

export const PageContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 2rem;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }
`;

export const HeroSection = styled.section`
  text-align: center;
  padding: 2rem 0;

  @media (prefers-reduced-motion: no-preference) {
    > * {
      animation: rise 0.9s cubic-bezier(0.05, 0.7, 0.1, 1) backwards;
    }

    > :nth-child(2) { animation-delay: 0.08s; }
    > :nth-child(3) { animation-delay: 0.14s; }
    > :nth-child(4) { animation-delay: 0.2s; }
    > :nth-child(5) { animation-delay: 0.26s; }

    /* The hero steps back as the page scrolls. */
    @supports (animation-timeline: scroll()) {
      animation: recede linear both;
      animation-timeline: scroll(root);
      animation-range: 120px 640px;
    }
  }

  h2 {
    font-size: 1.5rem;
    margin: 0 0 1rem;
  }

  h1 {
    font-size: clamp(2.5rem, 8vw, 4rem);
    margin-bottom: 1.5rem;
    width: fit-content;
    margin-inline: auto;

    /* The text colour opens around the pointer (utils/nameGlow) and shows the colours behind it. */
    span {
      display: block;
      background:
        radial-gradient(circle at var(--x, 0px) var(--y, 0px), transparent calc(var(--r, 0px) * 0.3), ${props => props.theme.colors.text} var(--r, 0px)),
        linear-gradient(90deg, #2F6BFF, #0FB5A0 50%, #F59E0B);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      transition: --x 0.18s ease-out, --y 0.18s ease-out, --r 0.5s cubic-bezier(0.2, 0, 0, 1);
    }
  }

  p {
    font-size: 1.25rem;
    color: ${props => props.theme.colors.textSecondary};
    max-width: 600px;
    margin: 0 auto 2rem;
    line-height: 1.8;
  }

  img {
    width: 280px;
    height: 280px;
    border-radius: 50%;
    object-fit: cover;
    margin: 2rem auto;
    border: 2px solid ${props => props.theme.colors.border};
    transition: transform 0.5s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.5s;

    &:hover {
      transform: scale(1.06);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
    }

    @media (max-width: 480px) {
      width: 140px;
      height: 140px;
      margin: 0 auto 1.25rem;
    }
  }

  /* On a wide screen, the text is on the left and the photo on the right, in line with the content of the panels below. */
  @media (min-width: 960px) {
    display: grid;
    grid-template-columns: minmax(0, 620px) auto;
    justify-content: space-between;
    align-items: center;
    column-gap: 4rem;
    padding: 2.5rem clamp(1.5rem, 4vw, 3.5rem);
    text-align: left;

    > img { grid-column: 2; grid-row: 1 / span 4; width: 340px; height: 340px; margin: 0; }
    > h1, > h2, > p, > div { grid-column: 1; margin-inline: 0; }
    > h1 { margin-bottom: 0.5rem; }
    > p { max-width: none; }
    > div { justify-content: flex-start; }
  }

  /* On a phone, the buttons fit on the first screen. */
  @media (max-width: 480px) {
    padding: 0 0 1.5rem;
    h1 { margin-bottom: 0.75rem; }
    h2 { margin-bottom: 0.75rem; }
    p { margin-bottom: 1.5rem; font-size: 1.1rem; line-height: 1.6; }
  }
`;

export const TimelineSection = styled.section`
  ${panel}
  margin-block: 2.5rem;

  > h1, > h2 {
    margin: 0 0 2.5rem;
    text-align: center;
  }

  &.compact > h2 {
    margin-bottom: 1.5rem;
    font-size: 1.75rem;
  }
`;

// The way to the next page, at the end of each page.
export const NextPage = styled.p`
  margin: 4rem 0 1rem;
  font-size: clamp(1.2rem, 2.6vw, 1.8rem);
  font-weight: 700;
  text-align: center;

  a { display: inline-flex; align-items: center; gap: 0.8rem; color: ${props => props.theme.colors.text}; }
`;

// The same button at the start and at the end of a project page.
const backButton = css`
  .back {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.7rem 1.4rem;
    border: 1.5px solid ${props => props.theme.colors.text};
    border-radius: 999px;
    background: ${props => props.theme.colors.panel};
    color: ${props => props.theme.colors.text};
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover { opacity: 1; background: ${props => props.theme.colors.text}; color: ${props => props.theme.colors.panel}; }
  }
`;

// The way to related projects, at the end of each project.
export const ProjectLinks = styled.nav`
  margin: clamp(4.5rem, 9vw, 7rem) 0 1rem;
  text-align: center;

  p { margin: 0 0 0.75rem; color: ${props => props.theme.colors.textSecondary}; font-size: 1.1rem; }
  ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem 2.75rem; margin: 0; padding: 0; list-style: none; }
  li a { display: inline-flex; align-items: center; gap: 0.7rem; color: ${props => props.theme.colors.text}; font-size: clamp(1.25rem, 2.4vw, 1.75rem); font-weight: 700; }
  ${backButton}
  .back { margin-top: 2.25rem; }
`;

export const TimelineItem = styled.div`
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  align-items: start;
  gap: 2rem;
  margin-bottom: 1.75rem;
  padding: 2rem;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 18px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    border-color: ${props => props.theme.colors.textSecondary};
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
    padding: 1.5rem;
  }

  .job-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .year {
    font-weight: 700;
    color: ${props => props.theme.colors.link};
    font-size: 1.25rem;
  }

  .job-meta img {
    width: 112px;
    height: 58px;
    object-fit: contain;
    padding: 5px;
    background: #fff;
    border-radius: 4px;
  }

  .content {
    min-width: 0;

    h3 {
      font-size: 1.25rem;
      margin: 0 0 0.25rem;
    }

    ul {
      margin: 0.75rem 0 0;
      padding-left: 1.25rem;
    }

    h4 {
      margin-top: 0;
      margin-bottom: 0.5rem;
    }

    p {
      margin: 0.5rem 0;
      font-size: 0.95rem;
    }

    a {
      display: inline-block;
      margin-top: 0.5rem;
    }

    li a {
      display: inline;
      margin-top: 0;
    }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 1rem 0 0;
      padding: 0;
      list-style: none;
    }

    .tags li {
      margin: 0;
      padding: 0.2rem 0.7rem;
      border: 1px solid ${props => props.theme.colors.border};
      border-radius: 6px;
      background: ${props => props.theme.colors.background};
      color: ${props => props.theme.colors.textSecondary};
      font-size: 0.85rem;
    }

    .media {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(210px, 100%), 1fr));
      gap: 0.9rem;
      margin: 1.25rem 0 0.25rem;
    }

    /* Tiles with the title over the picture. */
    .media a {
      position: relative;
      margin: 0;
      overflow: hidden;
      border: 1px solid ${props => props.theme.colors.border};
      border-radius: 14px;
      aspect-ratio: 16 / 10;
      color: #fff;
    }

    .media a:hover {
      opacity: 1;
    }

    .media a:hover img {
      transform: scale(1.05);
    }

    .media img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      transition: transform 0.6s cubic-bezier(0.2, 0, 0, 1);
    }

    .media span {
      position: absolute;
      inset: auto 0 0;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 2.75rem 0.9rem 0.75rem;
      background: linear-gradient(transparent, rgba(10, 13, 18, 0.55) 45%, rgba(10, 13, 18, 0.88));
      font-size: 0.9rem;
      font-weight: 600;
      line-height: 1.3;
    }

    .media .arrow {
      flex: 0 0 auto;
      margin-bottom: 0.2rem;
    }

    /* Portrait cover: show the title rather than the top edge. */
    .media img[src='/masters-thesis.jpg'] {
      object-position: center 78%;
    }

    /* Two for each line on phones, so the experience stays short. */
    @media (max-width: 560px) {
      .media { grid-template-columns: 1fr 1fr; gap: 0.6rem; }
      .media a { aspect-ratio: 4 / 3; border-radius: 12px; }
      .media a:only-child { grid-column: 1 / -1; aspect-ratio: 16 / 10; }
      .media span { padding: 2rem 0.6rem 0.55rem; font-size: 0.78rem; line-height: 1.25; }
      .media a:not(:only-child) .arrow { display: none; }
    }
  }
`;

export const ProjectsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin: 2.25rem 0 0;

  > * {
    flex: 0 1 calc((100% - 3rem) / 3);
    min-width: min(300px, 100%);
  }

  @media (max-width: 768px) {
    gap: 2rem;

    > * {
      flex-basis: 100%;
    }
  }

  /* All projects: the main ones get more room. */
  @media (min-width: 1000px) {
    &.bento { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-auto-flow: dense; }
    &.bento > * { grid-column: span 2; min-width: 0; }
    &.bento > .half { grid-column: span 3; }
    &.bento > .wide { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); align-items: center; }
    &.bento > .wide .project-info { padding: 2rem 2.5rem; }
    &.bento > .wide .card-title { font-size: 1.6rem; }
    &.bento > .wide p { font-size: 1.05rem; }
  }
`;

export const ProjectCard = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  transition: transform 0.4s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.4s ease, border-color 0.3s ease;

  &:hover {
    border-color: ${props => props.theme.colors.textSecondary};
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
    transform: translateY(-6px);

    .project-preview img {
      transform: scale(1.04);
    }
  }

  /* The whole card opens the project page; the video and the other links stay on top. */
  .main-link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
  .project-links a:not(.main-link), .project-preview.video, iframe { position: relative; z-index: 2; }

  iframe {
    width: 100%;
    aspect-ratio: 16 / 9;
    display: block;
    height: auto;
    border: none;
  }

  .project-preview {
    display: block;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #fff;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.2, 0, 0, 1);
    }

    &:hover {
      opacity: 1;
    }

    &.video {
      position: relative;
      width: 100%;
      padding: 0;
      border: 0;
      border-radius: 0;
    }

    .play {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      margin: auto;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1);
    }

    &.video:hover .play {
      transform: scale(1.12);
    }

    &.contain img {
      object-fit: contain;
      padding: 2rem;
    }
  }

  .project-info {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 1.6rem;

    .card-title {
      font-size: 1.25rem;
      margin-top: 0;
      margin-bottom: 0.75rem;
      color: ${props => props.theme.colors.text};
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .project-year {
      flex: 0 0 auto;
      color: ${props => props.theme.colors.textSecondary};
      font-size: 0.85rem;
      font-weight: 500;
    }

    p {
      font-size: 0.95rem;
      margin: 0;
    }

    .project-note {
      margin-top: 0.6rem;
      font-size: 0.85rem;
    }

    .project-links {
      margin-top: auto;
      padding-top: 1.25rem;
    }
  }
`;

export const ContactIntro = styled.div`
  text-align: center;

  p {
    max-width: 700px;
    margin-inline: auto;
    text-wrap: balance;
    font-size: 1.1rem;
  }
`;

export const ContactDetails = styled.dl`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 800px;
  margin: 3rem auto 0;

  > div {
    padding: 1.5rem;
    border: 1px solid ${props => props.theme.colors.border};
    border-radius: 12px;
    background: ${props => props.theme.colors.surface};
  }

  dt {
    margin-bottom: 0.35rem;
    color: ${props => props.theme.colors.text};
    font-weight: 600;
  }

  dd {
    margin: 0;
    color: ${props => props.theme.colors.textSecondary};
  }

  ul { margin: 0; padding-left: 1.1rem; }

  .place {
    position: relative;
    grid-column: 1 / -1;
    overflow: hidden;
    overflow: clip; /* focusing the globe must not scroll the card */
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 420px;
    padding-right: 486px;

    dd + dt { margin-top: 1.25rem; }
  }

  .globe {
    position: absolute;
    top: 50%;
    right: -74px;
    width: 580px;
    height: 580px;
    transform: translateY(-50%);
    cursor: grab;
    touch-action: pan-y;

    &:active { cursor: grabbing; }
    &:focus-visible { outline: 3px solid ${props => props.theme.colors.link}; outline-offset: -44px; }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .place { min-height: 0; padding: 1.5rem; }
    .globe { position: static; display: block; width: 116%; height: auto; aspect-ratio: 1; margin: 0 -8% -8%; transform: none; }
  }
`;

export const ContactCard = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  position: relative;
  max-width: 800px;
  margin: 2rem auto 0;
  padding: 1.75rem;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 12px;
  background: ${props => props.theme.colors.surface};

  .wide { grid-column: 1 / -1; }
  label { display: grid; gap: 0.35rem; margin: 0; color: ${props => props.theme.colors.text}; font-weight: 600; }
  small { color: ${props => props.theme.colors.textSecondary}; font-weight: 400; }

  input, select, textarea {
    width: 100%;
    min-height: 46px;
    padding: 0.6rem 0.8rem;
    border: 1px solid ${props => props.theme.colors.textSecondary};
    border-radius: 8px;
    background: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    font: inherit;
    font-weight: 400;
  }
  textarea { resize: vertical; }

  .whatsapp { display: grid; gap: 0.35rem; font-weight: 600; }
  .number { display: flex; border: 1px solid ${props => props.theme.colors.textSecondary}; border-radius: 8px; background: ${props => props.theme.colors.background}; }
  .number:focus-within { outline: 2px solid ${props => props.theme.colors.link}; outline-offset: 1px; }
  .number input { flex: 1; min-width: 0; min-height: 44px; border: 0; background: none; outline: none; }
  .country { position: relative; display: flex; flex: none; border-right: 1px solid ${props => props.theme.colors.border}; border-radius: 7px 0 0 7px; font-weight: 400; }
  .country:hover, .country:focus-within { background: ${props => props.theme.colors.border}; }
  .country span { display: flex; align-items: center; gap: 0.45rem; padding: 0 0.7rem 0 0.8rem; }
  .country i { font-size: 1.15rem; font-style: normal; line-height: 1; }
  .country select { position: absolute; inset: 0; height: 100%; min-height: 0; padding: 0; opacity: 0; cursor: pointer; }

  .trap { position: absolute; left: -9999px; width: 1px; }
  .send { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; }
  .send p { flex: 1 1 260px; margin: 0; color: ${props => props.theme.colors.textSecondary}; font-size: 0.95rem; }

  button {
    min-height: 46px;
    padding: 0 1.75rem;
    border: 0;
    border-radius: 8px;
    background: ${props => props.theme.colors.text};
    color: ${props => props.theme.colors.background};
    font-weight: 600;
  }
  button { display: inline-flex; align-items: center; gap: 0.6rem; }
  button svg { transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1); }
  button:hover svg { transform: translate(3px, -3px); }
  button.leaving svg { transform: translate(14px, -14px); opacity: 0; transition: transform 0.6s ease-in, opacity 0.6s ease-in; }
  button:disabled { opacity: 0.6; }

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
    .number { max-width: none; }
  }
`;

export const AboutMe = styled(TimelineSection)`
  && { padding-block: 2.25rem; }
  h2 { margin-bottom: 1.5rem; }
  > div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 340px); align-items: center; gap: 1.5rem 4rem; max-width: 1040px; margin: 0 auto; }
  p { margin: 0 0 1rem; font-size: 1.1rem; line-height: 1.7; }
  p:last-child { margin-bottom: 0; }
  img { display: block; width: 100%; height: auto; aspect-ratio: 710 / 900; border-radius: 20px; object-fit: cover; object-position: 50% 15%; }

  @media (max-width: 800px) {
    > div { grid-template-columns: minmax(0, 1fr); }
  }
`;

export const ToolsBand = styled.div`
  > p { margin-bottom: 1.5rem; }

  .row-band {
    display: flex;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    user-select: none;
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  }
  .row-band::-webkit-scrollbar { display: none; }

  ul { display: flex; flex: none; margin: 0; padding: 0; list-style: none; }
  li { display: flex; align-items: center; gap: 0.6rem; margin: 0; padding: 0.75rem 2.75rem 0.75rem 0; color: ${props => props.theme.colors.textSecondary}; font-weight: 600; white-space: nowrap; }
  li svg, li { transition: color 0.25s ease, opacity 0.25s ease; }
  li { opacity: 0.85; }
  li svg { opacity: 0.85; }
  @media (hover: hover) {
    li:hover { opacity: 1; color: ${props => props.theme.colors.text}; }
    li:hover svg { opacity: 1; color: var(--tone, currentColor); }
  }

  @media (prefers-reduced-motion: reduce) {
    .row-band { -webkit-mask-image: none; mask-image: none; }
    ul { flex: 1; flex-wrap: wrap; }
    .copy { display: none; }
  }
`;

export const ContactButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 800px;
  margin: 2rem auto 0;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  a {
    display: flex;
    flex: 1 1 0;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    min-width: 0;
    padding: 0.875rem 1.25rem;
    white-space: nowrap;
    background: ${props => props.theme.colors.accent};
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      opacity: 0.85;
      transform: translateY(-2px);
      color: white;
    }

    &:active {
      transform: translateY(0);
    }

    &.outline {
      background: transparent;
      color: ${props => props.theme.colors.link};
      box-shadow: inset 0 0 0 1px ${props => props.theme.colors.accent};

      &:hover {
        color: ${props => props.theme.colors.link};
      }
    }

    &.dark {
      background: ${props => props.theme.colors.text};
      color: ${props => props.theme.colors.background};

      &:hover {
        color: ${props => props.theme.colors.background};
      }
    }
  }
`;

export const ListItem = styled.li`
  line-height: 1.8;
  margin-bottom: 1rem;
  color: ${props => props.theme.colors.textSecondary};

  strong {
    color: ${props => props.theme.colors.text};
  }

  a {
    color: ${props => props.theme.colors.link};
    text-decoration: none;

    &:hover {
      opacity: 0.7;
    }
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;

  a {
    padding: 0.7rem 1.6rem;
    border-radius: 12px;
    border: 1px solid ${props => props.theme.colors.border};
    background: ${props => props.theme.colors.panel};
    color: ${props => props.theme.colors.text};
    transition: border-color 0.2s;
    font-weight: 600;
  }

  /* The three buttons stay in one row on a phone. */
  @media (max-width: 480px) {
    gap: 0.5rem;
    a { padding: 0.7rem 0.75rem; font-size: 0.95rem; }
  }

  a svg {
    margin-right: 0.6rem;
    vertical-align: -0.15em;
  }

  a .arrow { margin: 0 0 0 0.5rem; vertical-align: 0; }

  a:hover { border-color: ${props => props.theme.colors.accent}; }
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
  gap: 3rem;

  section { view-timeline: --levels block; }

  h2 {
    font-size: 1.75rem;
  }

  h2.spaced {
    margin-top: 3rem;
  }

  .skills h3 {
    margin: 1.75rem 0 0.6rem;
    font-size: 1.15rem;
  }

  .skills h2 + h3 {
    margin-top: 0;
  }
`;

export const Bar = styled.div<{ level: number }>`
  margin-bottom: 1.1rem;

  > div:first-child {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.35rem;
  }

  small {
    color: ${props => props.theme.colors.textSecondary};
    white-space: nowrap;
  }

  .track {
    height: 8px;
    border-radius: 4px;
    background: ${props => props.theme.colors.border};
    overflow: hidden;
  }

  .track > div {
    height: 100%;
    width: ${props => props.level * 20}%;
    background: ${props => props.theme.colors.accent};
    border-radius: 4px;
    transform-origin: left;

    /* The bars fill as their section scrolls in, and are full once all of it is on the screen. */
    @media (prefers-reduced-motion: no-preference) {
      @supports (animation-timeline: view()) {
        animation: fill linear both;
        animation-timeline: --levels;
        animation-range: entry 20% entry 95%;
      }
    }
  }

  /* In one column the section is taller than the screen, so each bar follows its own place. */
  @media (max-width: 768px) {
    view-timeline: --levels block;
    .track > div { animation-range: entry 0% cover 25%; }
  }
`;

export const StatsGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  max-width: 960px;
  margin: 4.5rem auto 5.5rem;
  padding: 0;
  list-style: none;
  text-align: center;

  li {
    margin: 0;
  }

  strong {
    display: block;
    font-size: clamp(2.25rem, 5vw, 3.25rem);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  li > span {
    display: block;
    max-width: 180px;
    margin: 0.4rem auto 0;
    color: ${props => props.theme.colors.textSecondary};
    font-size: 0.95rem;
    line-height: 1.4;
  }

  @media (max-width: 768px) {
    margin-block: 3rem 4rem;
    grid-template-columns: 1fr 1fr;
  }
`;

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 1.5rem;

  button {
    padding: 0.45rem 1.1rem;
    border: 1px solid ${props => props.theme.colors.border};
    border-radius: 999px;
    background: transparent;
    color: ${props => props.theme.colors.text};
    font-size: 0.95rem;

    &:hover {
      background: ${props => props.theme.colors.surface};
    }

    &[aria-pressed='true'] {
      border-color: ${props => props.theme.colors.text};
      background: ${props => props.theme.colors.text};
      color: ${props => props.theme.colors.background};
    }
  }
`;

export const SearchDialog = styled.dialog`
  width: min(640px, calc(100vw - 2rem));
  margin: 14vh auto auto;
  padding: 0;
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 18px;
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);

  &::backdrop {
    background: rgba(0, 0, 0, 0.4);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
  }

  @media (prefers-reduced-motion: no-preference) {
    &[open] {
      animation: rise 0.35s cubic-bezier(0.05, 0.7, 0.1, 1);
    }
  }

  input {
    width: 100%;
    padding: 1.1rem 1.4rem;
    border: 0;
    border-bottom: 1px solid ${props => props.theme.colors.border};
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 1.15rem;
  }

  ul {
    max-height: 52vh;
    margin: 0;
    padding: 0.5rem;
    overflow-y: auto;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin: 0;
    padding: 0.6rem 0.9rem;
    border-radius: 10px;
    cursor: pointer;

    &[aria-selected='true'] {
      background: ${props => props.theme.colors.surface};
    }
  }

  b {
    display: block;
    font-weight: 600;
    line-height: 1.35;
  }

  small {
    color: ${props => props.theme.colors.textSecondary};
    white-space: nowrap;
  }

  .panel > p {
    margin: 0;
    padding: 0.75rem 1.4rem 1.5rem;
  }
`;

// A strip of pictures with a button to see the next one.
export const Slides = styled.div`
  position: relative;
  z-index: 2;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #fff;

  .strip { display: flex; height: 100%; overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; }
  .strip::-webkit-scrollbar { display: none; }
  .strip > * { flex: 0 0 100%; width: 100%; height: 100%; aspect-ratio: auto; scroll-snap-align: start; }
  .strip > img { display: block; object-fit: cover; object-position: top; }
  .strip > img.contain { padding: 12%; object-fit: contain; object-position: center; }
  .controls { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 0.35rem; padding: 4px; border-radius: 999px; background: rgba(0, 0, 0, 0.65); color: #fff; font-size: 0.85rem; font-variant-numeric: tabular-nums; }
  .controls button { display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: #fff; }
  .controls button:hover { background: rgba(255, 255, 255, 0.2); }
  .controls svg { margin: 0; transform: rotate(45deg); }
  .controls .previous svg { transform: rotate(225deg); }
  .controls .pause svg { transform: none; }

  &.photos { aspect-ratio: 4 / 3; background: #15171c; }
  &.photos .strip > img { object-fit: contain; object-position: center; }
`;

// A panel with videos that play in place, a few per row.
export const VideoGrid = styled.div`
  ${panel}
  margin-top: 1.5rem;
  &:first-child { margin-top: 3.5rem; }

  h2 { margin: 0 0 0.5rem; }
  > p { color: ${props => props.theme.colors.textSecondary}; }
  ul { display: grid; grid-auto-flow: dense; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 1.5rem 1.25rem; margin: 1.5rem 0 0; padding: 0; list-style: none; }
  li:has(iframe) { grid-column: 1 / -1; }
  button { position: relative; display: block; width: 100%; padding: 0; overflow: hidden; border: 1px solid ${props => props.theme.colors.border}; border-radius: 16px; background: #000; }
  button img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
  iframe { display: block; width: 100%; min-height: 200px; aspect-ratio: 16 / 9; border: 0; border-radius: 16px; background: #000; }
  li > span { display: block; margin-top: 0.6rem; font-weight: 600; }
  .play { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: rgba(0, 0, 0, 0.65); color: #fff; transform: translate(-50%, -50%); }
`;

// The five phases of a project: a ring for each one, joined by a line, over a card with what was done.
export const PhaseMap = styled.ol`
  --ring: 156px;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 3rem;

  > li { position: relative; padding: 0 1.1rem 1.75rem; border-radius: 16px; background: linear-gradient(transparent calc(var(--ring) / 2), ${props => props.theme.colors.panel} 0); text-align: center; }
  > li:not(:last-child)::before { content: ''; position: absolute; top: calc(var(--ring) / 2 - 2px); left: 50%; width: calc(100% + 1.25rem); height: 4px; background: ${props => props.theme.colors.border}; }
  .ring { --on: ${props => props.theme.colors.accent}; --off: ${props => props.theme.colors.border}; position: relative; display: grid; place-content: center; width: var(--ring); aspect-ratio: 1; margin: 0 auto; border-radius: 50%; background: linear-gradient(var(--on) 50%, var(--off) 50%); }
  > li:nth-child(even) .ring { background: linear-gradient(var(--off) 50%, var(--on) 50%); }
  .ring::before { content: ''; position: absolute; inset: 10px; border-radius: 50%; background: ${props => props.theme.colors.panel}; }
  h3 { position: relative; max-width: 7.5rem; margin: 0; font-size: 0.95rem; line-height: 1.25; }
  .number { position: relative; color: ${props => props.theme.colors.link}; font-size: 1.5rem; font-weight: 800; line-height: 1.3; }
  > li > ul { display: grid; gap: 1.4rem; padding: 1.75rem 0 0; }
  ul li { margin: 0; color: ${props => props.theme.colors.textSecondary}; font-size: 0.92rem; line-height: 1.5; overflow-wrap: break-word; }
  ul strong { display: block; margin-bottom: 0.2rem; color: ${props => props.theme.colors.text}; font-size: 1rem; line-height: 1.3; }

  /* Five columns need room. Below that, one row for each phase. */
  @media (max-width: 1100px) {
    --ring: 132px;
    grid-template-columns: minmax(0, 1fr);
    margin-top: 2rem;

    > li { display: grid; grid-template-columns: var(--ring) minmax(0, 1fr); align-items: center; gap: 2rem; padding: 1.5rem; background: ${props => props.theme.colors.panel}; text-align: left; }
    > li:not(:last-child)::before { display: none; }
    .ring { margin: 0; text-align: center; }
    .ring::before { inset: 8px; }
    h3 { max-width: 6.6rem; font-size: 0.85rem; }
    .number { font-size: 1.2rem; }
    > li > ul { padding: 0; }
  }

  @media (min-width: 640px) and (max-width: 1100px) {
    > li > ul { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.25rem 2rem; }
  }

  @media (max-width: 480px) {
    --ring: 112px;
    .ring::before { inset: 6px; }
    > li { gap: 1.1rem; padding: 1.1rem; }
    h3 { max-width: 5.6rem; font-size: 0.7rem; }
    .number { font-size: 1.05rem; }
  }
`;

export const StrengthsGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    margin: 0;
    padding: 1.75rem;
    border: 1px solid ${props => props.theme.colors.border};
    border-radius: 16px;
    background: ${props => props.theme.colors.surface};
  }

  h3 {
    margin: 0 0 0.5rem;
    font-size: 1.2rem;
  }

  p {
    margin: 0;
  }
`;

// One Gantt chart of the career roadmap.
export const RoadmapChart = styled.section`
  --name: 236px;
  view-timeline: --roadmap block;
  & + & { margin-top: 1.5rem; }
  position: relative;
  padding: 1.5rem 2rem 2rem;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 16px;
  background: ${props => props.theme.colors.surface};

  .stop {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    width: fit-content;
    margin: 1.5rem 0 0 auto;
    padding: 0.5rem 1rem;
    border: 1.5px dashed ${props => props.theme.colors.accent};
    border-radius: 9px;
    color: ${props => props.theme.colors.text};
    font-size: 0.95rem;
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .stop:hover { background: ${props => props.theme.colors.accent}; color: #fff; }

  .axis {
    position: relative;
    height: 1.75rem;
    margin-left: var(--name);
    color: ${props => props.theme.colors.textSecondary};
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;

    span {
      position: absolute;
      transform: translateX(-50%);
    }

  }

  .heading {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.25rem 1.5rem;
    margin: 0 0 0.9rem;
    color: ${props => props.theme.colors.textSecondary};

    h3 { margin: 0; color: ${props => props.theme.colors.text}; font-size: 1.2rem; }
    p { display: flex; gap: 1.25rem; margin: 0; color: inherit; font-size: 0.8rem; }
    span { display: inline-flex; align-items: center; gap: 0.5rem; }
    a { display: inline-flex; align-items: center; gap: 0.5rem; margin: -0.4rem 0; padding: 0.4rem 0; color: inherit; text-decoration: none; }
    a:hover { color: ${props => props.theme.colors.text}; }
    .shape { --tip: 5px; position: relative; width: 34px; height: 12px; border-radius: 3px; }
    .agile .shape { background: repeating-linear-gradient(to right, #177A42 0 10px, transparent 10px 12px); }
  }

  button {
    display: grid;
    grid-template-columns: var(--name) minmax(0, 1fr);
    align-items: center;
    width: 100%;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    transition: background 0.2s ease;
    color: ${props => props.theme.colors.text};
    font-size: 0.95rem;
    text-align: left;
  }

  .name {
    padding: 0.25rem 0.5rem 0.25rem 0;
    line-height: 1.3;
  }

  /* One vertical rule for each year, matching the axis. */
  .lane {
    position: relative;
    height: 100%;
    min-height: 34px;
    background: repeating-linear-gradient(to right, ${props => props.theme.colors.border} 0 1px, transparent 1px calc(100% / var(--years)));
  }

  .bar {
    position: absolute;
    top: 50%;
    height: 24px;
    margin-top: -12px;
    display: flex;
    align-items: center;
    padding: 0 0.6rem;
    border-radius: 7px;
    color: #fff;
    transform-origin: left;
    transition: filter 0.2s ease;
  }

  .shape {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: ${props => props.theme.colors.accent};
  }

  /* Waterfall moves one way, from phase to phase. */
  .waterfall .shape {
    background: #D09600;
    clip-path: polygon(0 0, calc(100% - var(--tip, 10px)) 0, 100% 50%, calc(100% - var(--tip, 10px)) 100%, 0 100%);
  }

  .waterfall .bar { color: #1B1300; } /* white is hard to read on gold */

  /* Agile is drawn in short iterations, the first one as long as the dates. */
  .agile .shape { background: linear-gradient(#177A42, #177A42) 0 0 / 87px 100% no-repeat, repeating-linear-gradient(to right, #177A42 0 22px, transparent 22px 25px); }

  .ongoing { padding-right: 0; }
  .short { --tip: 5px; padding: 0 0 0 4px; }
  .short small { font-size: 0.7rem; }
  @media (max-width: 1270px) { .short small { display: none; } }

  /* What is still going on fades out, because it has no end yet. */
  .ongoing .shape {
    -webkit-mask-image: linear-gradient(to right, #000 max(60%, 88px), rgba(0, 0, 0, 0.3));
    mask-image: linear-gradient(to right, #000 max(60%, 88px), rgba(0, 0, 0, 0.3));
  }

  .bar small {
    position: relative;
    overflow: hidden;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
  }

  button:hover { background: ${props => props.theme.colors.border}; }

  button:hover .bar {
    filter: brightness(1.1);
  }

  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      .bar {
        animation: fill linear both;
        /* All bars follow the chart, so they are full before its title and frame fit on the screen. */
        animation-timeline: --roadmap;
        animation-range: entry 5% entry 55%;
      }
    }
  }

  /* Smaller screens show every second year. */
  @media (max-width: 1000px) {
    .axis span:nth-child(even) { display: none; }
    .lane { background-image: repeating-linear-gradient(to right, ${props => props.theme.colors.border} 0 1px, transparent 1px calc(200% / var(--years))); }
  }

  /* The dates do not fit inside the shortest bars; the axis is enough. */
  @media (max-width: 1150px) {
    .bar small { display: none; }
    .ongoing .shape { -webkit-mask-image: linear-gradient(to right, #000 60%, rgba(0, 0, 0, 0.3)); mask-image: linear-gradient(to right, #000 60%, rgba(0, 0, 0, 0.3)); }
    .agile .bar .shape { background: repeating-linear-gradient(to right, #177A42 0 12px, transparent 12px 14px); }
  }

  @media (max-width: 768px) {
    /* Names stay beside the bars, and the frame goes away to leave the width to the scale. */
    --name: 142px;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    & + & { margin-top: 2.75rem; }

    button {
      min-height: 38px;
      padding: 0;
      border-radius: 0;
      font-size: 0.8rem;
    }

    .name {
      padding: 0 0.6rem 0 0;
      line-height: 1.2;
    }

    .lane {
      height: 100%;
    }

    .bar {
      height: 20px;
      margin-top: -10px;
      border-radius: 5px;
    }

    .bar .shape { --tip: 7px; }
    .short { border-radius: 2px; }
    .short .shape { --tip: 3px; }
  }

  /* Narrower names leave room between the years. */
  @media (max-width: 480px) {
    --name: 118px;
    .axis { font-size: 0.68rem; }
    button { font-size: 0.75rem; }
    .name { padding-right: 0.2rem; }
  }

  @media (max-width: 350px) {
    --name: 104px;
    .axis { font-size: 0.6rem; }
    button { font-size: 0.7rem; }
  }
`;

export const ScrumBoard = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 2rem 3.5rem;

  h3 {
    margin: 0;
    font-size: 1.6rem;
  }

  .where {
    margin: 0.4rem 0 1rem;
    color: ${props => props.theme.colors.link};
    font-weight: 600;
  }

  ul {
    margin: 1.25rem 0;
    padding: 0;
    list-style: none;
  }

  li {
    margin: 0;
    padding: 0.8rem 0;
    border-top: 1px solid ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.textSecondary};
  }

  li:last-child {
    border-bottom: 1px solid ${props => props.theme.colors.border};
  }

  strong {
    display: block;
    color: ${props => props.theme.colors.text};
  }

  .cycle {
    width: 100%;
    max-width: 540px;
    margin: 0 auto;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;

    .line { stroke: ${props => props.theme.colors.textSecondary}; stroke-width: 2.5; }
    .feedback { stroke-dasharray: 2 8; }
    .card { fill: ${props => props.theme.colors.surface}; stroke: ${props => props.theme.colors.textSecondary}; stroke-width: 2; }
    .ring { stroke: ${props => props.theme.colors.border}; stroke-width: 15; }
    .ring.small { stroke-width: 8; }
    .run { stroke: ${props => props.theme.colors.accent}; stroke-width: 15; stroke-dasharray: 32 68; transform-box: fill-box; transform-origin: center; }
    .run.daily { stroke: #1C8A4B; stroke-width: 8; }
    .market { fill: ${props => props.theme.colors.surface}; stroke: ${props => props.theme.colors.border}; stroke-width: 2; }
    .rise { stroke: ${props => (props.theme.title === 'dark' ? '#4CC38A' : '#1C8A4B')}; stroke-width: 4.5; stroke-dasharray: 100; }
    .area { fill: ${props => (props.theme.title === 'dark' ? '#4CC38A' : '#1C8A4B')}; opacity: 0.16; }
    marker path { stroke: ${props => props.theme.colors.textSecondary}; stroke-width: 1.8; }
    .label { fill: ${props => props.theme.colors.text}; font-size: 16px; font-weight: 600; text-anchor: middle; }
    .big { font-size: 26px; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .run { animation: turn 9s linear infinite; }
    .run.daily { animation-duration: 3s; }
    .rise { animation: rise-line 6s ease-in-out infinite; }
    @keyframes rise-line { from { stroke-dashoffset: 100; } 45%, 100% { stroke-dashoffset: 0; } }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const FlowChart = styled.svg`
  display: block;
  width: 100%;
  fill: none;
  background: ${props => props.theme.colors.panel};

  text { fill: ${props => props.theme.colors.text}; font-size: 15px; font-weight: 600; text-anchor: middle; }
  .detail { fill: ${props => props.theme.colors.textSecondary}; font-size: 13.5px; font-weight: 500; }
  .letters { fill: #1B2333; font-size: 20px; font-weight: 800; }
  .tile { fill: #fff; stroke: ${props => props.theme.colors.border}; stroke-width: 1.5; }
  .icon { stroke: #1B2333; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
  .wire { stroke: ${props => props.theme.colors.accent}; stroke-width: 2.5; stroke-dasharray: 3 9; stroke-linecap: round; }
  .wire.out { stroke: ${props => (props.theme.title === 'dark' ? '#4CC38A' : '#1C8A4B')}; }
  .wire.ai { stroke: ${props => props.theme.colors.textSecondary}; }

  @media (max-width: 600px) {
    text { font-size: 21px; }
    .detail { display: none; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .wire { animation: flow 1.2s linear infinite; }
  }
`;

export const CaseStudy = styled.article`
  max-width: 1180px;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;

  ${backButton}
  /* The title stays smaller than the name on the home page and than the title of the Projects page. */
  h1 { margin: 2.25rem 0 1.25rem; font-size: clamp(1.9rem, 4.5vw, 3rem); line-height: 1.1; }
  h2 { margin: 0 0 1.25rem; font-size: clamp(1.5rem, 2.6vw, 2rem); line-height: 1.2; }
  section { margin-top: clamp(4.5rem, 9vw, 7rem); }
  ul, ol { margin: 0; padding: 0; list-style: none; }
  .intro, .lead { font-size: 1.15rem; }
  .meaning { font-size: clamp(1.1rem, 2vw, 1.3rem); font-weight: 600; }
  .columns li a { text-decoration: underline; text-underline-offset: 3px; }
  .note { margin-top: 1rem; color: ${props => props.theme.colors.textSecondary}; font-size: 0.95rem; }

  .project-cover {
    position: relative;
    overflow: hidden;
    margin-top: 2.5rem;
    border-radius: 24px;
    background: #fff;

    > img { display: block; width: 100%; max-height: 520px; object-fit: cover; }
    &.contain > img { padding: 4rem; object-fit: contain; max-height: 320px; }
    iframe, .video { display: block; position: relative; width: 100%; aspect-ratio: 16 / 9; padding: 0; border: 0; border-radius: 0; background: #000; }
    iframe + .play { background: rgba(0, 0, 0, 0.85); pointer-events: none; }
    &#video { scroll-margin-top: 100px; }
    .video img { width: 100%; height: 100%; object-fit: cover; }
    .play { position: absolute; inset: 0; display: grid; place-items: center; width: 72px; height: 72px; margin: auto; border-radius: 50%; background: rgba(0, 0, 0, 0.6); color: #fff; }
  }

  .columns p + h2 { margin-top: 3.5rem; }
  .columns {
    display: grid;
    grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
    gap: 2.5rem 5rem;
    margin-top: 3rem;

    dl { margin: 0; }
    dl > div { padding: 0.8rem 0; border-top: 1px solid ${props => props.theme.colors.border}; }
    dt { color: ${props => props.theme.colors.textSecondary}; font-size: 0.95rem; font-weight: 500; }
    dd { margin: 0; font-weight: 600; }
    li { padding: 0.75rem 0; border-top: 1px solid ${props => props.theme.colors.border}; }
    ul { margin-bottom: 3.5rem; }
  }

  .tour {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
    align-items: start;
    gap: 2.5rem 5rem;

    ul { margin-top: 1.5rem; }
    li { padding: 0.9rem 0; border-top: 1px solid ${props => props.theme.colors.border}; color: ${props => props.theme.colors.textSecondary}; }
    li strong { display: block; color: ${props => props.theme.colors.text}; }
    > a { display: block; overflow: hidden; border: 1px solid ${props => props.theme.colors.border}; border-radius: 20px; }
    img { display: block; width: 100%; height: auto; }
    .article { margin-top: 1.5rem; }
    .article a { text-decoration: underline; text-underline-offset: 3px; }
    .picture { padding: 1.75rem; border: 1px solid ${props => props.theme.colors.border}; border-radius: 20px; background: #fff; }

    @media (max-width: 860px) { grid-template-columns: minmax(0, 1fr); }

    &.wide {
      grid-template-columns: minmax(0, 1fr);
      ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); column-gap: 5rem; }
    }
  }

  .numbers-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem 2rem;
    margin-top: 2.5rem;

    strong { display: block; font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1.1; }
  }

  .stat { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.25rem; margin: 0 0 1.5rem; font-size: 1.25rem; }
  .stat strong { color: ${props => (props.theme.title === 'dark' ? '#4CC38A' : '#1C8A4B')}; font-size: clamp(2.75rem, 6vw, 3.5rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1; }

  .integrations { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 1.5rem; margin-top: 2rem; }
  .integrations > div { padding: 1.5rem; border-radius: 20px; background: ${props => props.theme.colors.panel}; }
  .integrations h3 { margin: 0 0 0.75rem; font-size: 1.15rem; }
  .integrations ul { margin: 0; padding: 0; list-style: none; }
  .integrations li { padding: 0; border: 0; }
  .integrations a, .integrations .item { display: flex; align-items: center; gap: 0.9rem; min-height: 60px; color: ${props => props.theme.colors.textSecondary}; font-size: 0.95rem; line-height: 1.4; text-decoration: none; }
  .integrations a:hover strong { text-decoration: underline; }
  .integrations strong { display: block; color: ${props => props.theme.colors.text}; }
  .integrations .arrow { margin-left: 0.4rem; }
  .integrations img { flex: none; padding: 4px; border: 1px solid ${props => props.theme.colors.border}; border-radius: 10px; background: #fff; object-fit: contain; }

  .project-logo { display: block; width: 100%; max-width: 230px; height: auto; margin-bottom: 1.5rem; border-radius: 16px; }
  .project-logo.mark { height: 116px; padding: 1.1rem 1.25rem; object-fit: scale-down; }
  .seals { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1rem; }
  .seals img { box-sizing: content-box; width: auto; max-width: calc(100% - 2rem); height: auto; max-height: 60px; padding: 0.9rem 1rem; border-radius: 14px; background: #fff; }

  .slides { margin: 1.5rem 0 2.5rem; border-radius: 20px; scroll-margin-top: 230px; }

  .shot {
    display: block;
    width: 100%;
    margin: 2.5rem 0 0;
    padding: 0;
    overflow: hidden;
    border: 1px solid ${props => props.theme.colors.border};
    border-radius: 20px;
    background: ${props => props.theme.colors.panel};
    color: ${props => props.theme.colors.textSecondary};
    text-align: left;

    img { display: block; width: 100%; height: auto; }
    span { display: block; padding: 1rem 1.25rem 1.15rem; }
    strong { display: block; color: ${props => props.theme.colors.text}; }
  }

  .shots-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;

    .shot { margin: 0; }
    .shot:last-child:nth-child(odd) { grid-column: 1 / -1; }
  }

  .flow { margin: 2.5rem 0 1.25rem; }
  .flow svg { max-height: 620px; border: 1px solid ${props => props.theme.colors.border}; border-radius: 24px; }

  .split {
    display: grid;
    margin-top: 1.5rem;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 0 3rem;

    li { padding: 0.9rem 0; border-top: 1px solid ${props => props.theme.colors.border}; }
    li strong { display: block; }
  }
  .split + .chart { margin-top: 3rem; }
  .chart h3 { margin: 0 0 1.25rem; font-size: 1.5rem; }

  .chart {
    margin: 2.5rem 0 0;
    padding: 1.5rem;
    border-radius: 20px;
    background: ${props => props.theme.colors.panel};

    figcaption { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin-bottom: 1rem; }
    .switch { display: inline-flex; gap: 0.25rem; margin-bottom: 1.25rem; padding: 0.3rem; border-radius: 999px; background: ${props => props.theme.colors.border}; }
    .switch button { padding: 0.45rem 1.5rem; border: 0; border-radius: 999px; background: transparent; color: ${props => props.theme.colors.textSecondary}; font-size: 1.5rem; font-weight: 700; line-height: 1.3; }
    .switch button[aria-pressed='true'] { background: ${props => props.theme.colors.panel}; color: ${props => props.theme.colors.text}; }
    figcaption span::before { content: ''; display: inline-block; width: 12px; height: 12px; margin-right: 0.45rem; border-radius: 3px; background: #F2B200; }
    figcaption .used::before { background: ${props => props.theme.colors.accent}; }
    svg { display: block; width: 100%; }
    text { fill: ${props => props.theme.colors.textSecondary}; font-size: 13px; }
    line { stroke: ${props => props.theme.colors.border}; }
    rect.used { fill: ${props => props.theme.colors.accent}; }
    figcaption .solar::before { width: 22px; height: 3px; margin-bottom: 4px; border-radius: 0; background: repeating-linear-gradient(to right, #F2B200 0 6px, transparent 6px 8px); }
    rect.heat { fill: #C2410C; }
    figcaption .heat::before { background: #C2410C; }
    rect.oven { fill: #0E9384; }
    figcaption .oven::before { background: #0E9384; }
    rect.home { fill: ${props => props.theme.colors.textSecondary}; }
    figcaption .home::before { background: ${props => props.theme.colors.textSecondary}; }
    /* A thin gap keeps the parts apart, also for people who do not see their colours. */
    rect:not(.hit) { stroke: ${props => props.theme.colors.panel}; stroke-width: 1; }
    rect:not(.hit) { transition: y 1.2s cubic-bezier(0.4, 0, 0.2, 1), height 1.2s cubic-bezier(0.4, 0, 0.2, 1); }
    @media (prefers-reduced-motion: reduce) { rect:not(.hit) { transition: none; } }
    rect.hit { fill: transparent; }
    rect.hit:hover { fill: ${props => props.theme.colors.text}; fill-opacity: 0.12; }
    .on-fill { pointer-events: none; }
    .on-fill text { fill: #fff; stroke: rgba(0, 0, 0, 0.55); stroke-width: 3px; paint-order: stroke; font-weight: 700; }
    polyline { fill: none; stroke: #F2B200; stroke-width: 3; stroke-dasharray: 7 3.5; stroke-linejoin: round; }
  }

  .lightbox {
    width: min(96vw, 1280px);
    max-width: none;
    margin: auto;
    padding: 0;
    border: 0;
    border-radius: 16px;
    background: #111;

    &::backdrop { background: rgba(0, 0, 0, 0.8); }
    img { display: block; width: 100%; height: auto; }
    button { position: absolute; top: 12px; right: 12px; padding: 0.5rem 1.1rem; border: 0; border-radius: 999px; background: #fff; color: #111; font-weight: 700; }
  }


  @media (max-width: 800px) {
    section { margin-top: 3.5rem; }
    .columns, .shots-grid, .split { grid-template-columns: minmax(0, 1fr); }
    .numbers-row { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem 1rem; }
    .chart { padding: 1rem 0.75rem; }
    .chart text { font-size: 17px; }
    /* Edge to edge: below 200px of height the buttons of the YouTube player overlap. */
    .project-cover:has(iframe, .video) { margin-inline: -1.5rem; border-radius: 0; }
    .project-cover iframe { min-height: 200px; }
  }
`;

// The scale of a job in a few large numbers.
export const Scale = styled.ul`
  &&&& { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem 1.5rem; margin: 1.25rem 0; padding: 0; list-style: none; }
  &&&& li { margin: 0; padding: 0; border: 0; color: ${props => props.theme.colors.textSecondary}; font-size: 0.95rem; line-height: 1.4; }
  &&&& li::before { content: none; }
  strong { display: block; color: ${props => props.theme.colors.text}; font-size: 2rem; letter-spacing: -0.02em; line-height: 1.2; }
`;

export const ClientLogos = styled.div`
  margin-top: 1.25rem;
  color: ${props => props.theme.colors.textSecondary};

  &&& ul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.75rem;
    margin: 0.75rem 0 0;
    padding: 0;
    list-style: none;
  }

  &&& li {
    display: flex;
    margin: 0;
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.2;
  }

  .logo {
    background: currentColor;
    opacity: 0.8;
    transition: background-color 0.25s, opacity 0.25s;
    -webkit-mask: center / contain no-repeat;
    mask: center / contain no-repeat;
  }

  li:hover .logo {
    background: var(--tone, ${props => props.theme.colors.text});
    opacity: 1;
  }
`;
