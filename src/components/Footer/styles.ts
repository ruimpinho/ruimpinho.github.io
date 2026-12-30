import styled from 'styled-components';

export const Container = styled.footer`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem 2rem;
  margin-top: auto;
  padding: 1.5rem 2rem;
  border-top: 1px solid ${props => props.theme.colors.border};
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.95rem;
  font-weight: 500;

  p { margin: 0; }
  nav, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.5rem; }
  .actions { justify-content: flex-end; }

  a, button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 40px;
    min-height: 40px;
    padding: 0 0.6rem;
    border: 0;
    border-radius: 999px;
    background: none;
    color: inherit;
    font: inherit;
    text-decoration: none;
  }

  a:hover, button:hover { color: ${props => props.theme.colors.text}; }

  .top {
    gap: 0.4rem;
    padding: 0 1rem;
    border: 1px solid ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.text};
  }

  .top:hover { border-color: ${props => props.theme.colors.text}; }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    padding: 1.5rem;

    p { order: 3; }
    nav, .actions { justify-content: center; }
    nav { gap: 0; }
    nav a { padding: 0 0.5rem; }
  }
`;
