import React, { FC } from 'react';
import SiteLink from './SiteLink';

// Turns the names of projects inside the text into links.
const ExperienceBullet: FC<{ text: string; links?: { label: string; url: string }[] }> = ({ text, links = [] }) => {
  const found = links.find(({ label }) => text.includes(label));
  if (!found) return <>{text}</>;

  const start = text.indexOf(found.label);
  const others = links.filter((link) => link !== found);
  return (
    <>
      <ExperienceBullet text={text.slice(0, start)} links={others} />
      <SiteLink href={found.url}>{found.label}</SiteLink>
      <ExperienceBullet text={text.slice(start + found.label.length)} links={others} />
    </>
  );
};

export default ExperienceBullet;
