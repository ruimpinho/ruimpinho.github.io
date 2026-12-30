import React, { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import Gallery from './Gallery';
import Phases from './Phases';
import ProjectEnd from './ProjectEnd';
import { projects, roseArticle, rosePictures, rsnaPhotos } from '../content';

const { phases = [] } = projects.find(({ name }) => name === 'ROSE')!;

const VIDEO_ID = 'b-PXUVOqjZY';

// Facts come from the official project site (rose.las.ipn.pt) and Rui's CV and LinkedIn.
const RoseCase: FC = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="case">
      <p className="back"><Link to="/projects">All projects</Link></p>
      <header>
        <h1>ROSE: ultrasound exams by robot, over the internet</h1>
        <p className="meaning">Robot Sensing for Tele-Ecography</p>
        <p className="intro">
          ROSE lets a doctor examine a patient who is somewhere else. The doctor moves a probe, a robot arm repeats
          the movement on the patient, and the ultrasound image comes back live.
        </p>
      </header>

      <div className="case-body">
        <dl className="case-facts">
          <div><dt className="visually-hidden">Logo</dt><dd><img className="picture" src="/logos/rose.png" alt="ROSE, Robot Sensing for Tele-Ecography" width="409" height="183" /></dd></div>
          <div><dt>My role</dt><dd>Project manager and developer</dd></div>
          <div><dt>Company</dt><dd>Sensing Future Technologies</dd></div>
          <div><dt>Consortium</dt><dd>Sensing Future Technologies (lead), University of Coimbra, Luz Saúde and Instituto Pedro Nunes</dd></div>
          <div><dt>Period</dt><dd>2017 - 2020</dd></div>
          <div><dt>Budget</dt><dd>€1,045,440, of which €746,980 from the EU</dd></div>
          <div><dt>Approach</dt><dd>Waterfall</dd></div>
          <div><dt>Funding</dt><dd>Centro 2020, through Portugal 2020 and the EU (ERDF)<img className="seal" src="/funding/centro2020.png" alt="Centro 2020, Portugal 2020 and the European Regional Development Fund" width="497" height="40" /></dd></div>
        </dl>

        <div className="case-text">
          <h2>The problem</h2>
          <p>
            Few doctors specialise in ultrasound, and many patients live far from one. Some travel hundreds of
            kilometres for an exam. Small hospitals, clinics and health centres often can’t keep a radiologist on site.
          </p>

          <h2>How it works</h2>
          <p>The system has two portable stations, linked by an ordinary internet connection.</p>
          <div className="stations">
            <div>
              <h3>Doctor station</h3>
              <p>The doctor has full control of the probe and feels the force it applies to the patient.</p>
            </div>
            <ul aria-label="What travels between the stations">
              <li><span aria-hidden="true">→</span> Probe movement</li>
              <li><span aria-hidden="true">←</span> Contact force</li>
              <li><span aria-hidden="true">←</span> Ultrasound image</li>
              <li><span aria-hidden="true">←</span> Webcam video</li>
            </ul>
            <div>
              <h3>Patient station</h3>
              <p>A lightweight robot arm holds the probe. The hardware limits its force to protect the patient.</p>
            </div>
          </div>
          <div className="case-pictures">{rosePictures.map(({ src, alt, width, height }) => <img key={src} src={src} alt={alt} width={width} height={height} loading="lazy" />)}</div>
          <p>Exam data is saved in formats that match the standards hospitals already use.</p>

          <h2>What I did</h2>
          <ul>
            <li>Managed the project across a company, a university, a healthcare group and a research institute.</li>
            <li>Co-developed the web interface and the backend.</li>
            <li>Worked on the video transmission, using a medical-device SDK.</li>
          </ul>

          <h2>The result</h2>
          <p>
            We finished a working MVP and exhibited it in Chicago at RSNA 2019, the world’s largest radiology congress.
          </p>
          <p className="project-links">
            <a href="https://rose.las.ipn.pt/" target="_blank" rel="noopener noreferrer">Official project site (in Portuguese)</a>
            <a href={roseArticle} target="_blank" rel="noopener noreferrer">My article on telemedicine</a>
          </p>
          <Gallery auto id="rsna" className="photos" label="RSNA 2019">{rsnaPhotos.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" />)}</Gallery>
          <div className="video">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1`}
                title="ROSE demonstration video"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)}>
                <img src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`} alt="A doctor using the ROSE doctor station, with the ultrasound image on screen" />
                <span>Play the demo video</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <section className="case-steps">
        <h2>Project phases</h2>
        <Phases phases={phases} />
      </section>

      <ProjectEnd name="ROSE" />
    </article>
  );
};

export default RoseCase;
