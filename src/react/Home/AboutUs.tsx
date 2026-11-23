/* Noah Klein */

import './AboutUs.css';
import SeasonRecord from './SeasonRecord';
import ZeffyEmbed from '../common/ZeffyEmbed';
import { YouTubeEmbed } from 'react-social-media-embed';

const AboutUs = () => {
  return (
    <section className="AboutUs">
      <div className="about-top-layout">
        <div className="row">
          <div className="introText">
            <h2>About BUCKS Robotics</h2>
            <p style={{ padding: '0' }}>
              BUCKS Robotics represents The Ohio State University in the VEX U Robotics Competition (VURC)
              — a collegiate-level engineering challenge where student teams design, build, and
              program custom robots to compete on a global stage. We are a student-run organization
              dedicated to hands-on innovation, collaboration, and technical excellence in the world
              of competitive robotics.
            </p>
          </div>
          <ZeffyEmbed />
        </div>
        <div className='season-records'>
          <SeasonRecord season="High Stakes" wins={21} losses={3} />
          <SeasonRecord season="Push Back" wins={15} losses={18} />
          <SeasonRecord season="Override" wins={0} losses={0} />
        </div>
      </div>

      <h2>Competitive Success</h2>
      <p>
        BUCKS had a remarkable first season (24-25) in VEXU, growing steadily with each competition. We
        kicked things off at the Riverbots Signature Event, finished 6-2, placing 5th, finishing in
        the quarterfinals, and earning the Sportsmanship Award. At NUKEtown, we built on that
        momentum with a 6-1 record, a 3rd place finish, a 96-point skills score, and the Judges
        Award.
      </p>
      <p>
        BUCKS ended that season at the VEXU World Championship with an undefeated 9-0 qualification
        run, finishing 2nd in the Technology Division. Our run ended in the semifinals against{' '}
        <a target="_blank" href="https://tntnvex.com/">
          TNTN
        </a>
        , the eventual triple crown winner (World Champion, Skills Champion, and Excellence Award
        recipient).
        <br />
        <br />
        After the tournament, a TNTN team member said:
        <blockquote>“We didn't even scout after semis — we thought you would win.”</blockquote>
        Though our run ended in the semifinals, we're proud of our growth, teamwork, and
        accomplishments. We are excited for what comes next for BUCKS.
      </p>

      <h2>Worlds Recap!</h2>
      <div className="video-wrapper">
        <YouTubeEmbed
          url="https://www.youtube.com/embed/YreDxcPKVq4?si=SVTML77ccOCmk1E0"
          width="100%"
          height="100%"
          className="youtube-iframe"
          title="BUCKS Robotics 2023-2024 Season Recap"
        />
      </div>
    </section>
  );
};

export default AboutUs;
