/* Noah Klein */

import './Sponsors.css';

const Sponsors = () => {
  const sponsors = [
    // {
    //   name: ' ',
    //   logo: ' ',
    //   href: ' ',
    // },
    {
      name: 'Polymaker',
      logo: 'assets/sponsors/Polymaker-logo.png',
      href: 'https://polymaker.com/',
    },
    // {
    //   name: ' ',
    //   logo: ' ',
    //   href: ' ',
    // },
  ];

  return (
    <section className="Sponsors">
      <h2>Our Sponsors</h2>
      <div className="container">
        {sponsors.map((sponsor, index) => (
          <a href={sponsor.href} target="_blank">
            <img key={index} src={sponsor.logo} alt={sponsor.name} />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Sponsors;
