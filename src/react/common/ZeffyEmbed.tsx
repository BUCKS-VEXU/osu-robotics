/* Noah Klein */
/* Tyler Ing */

import { useEffect } from 'react';

const ZeffyEmbed = () => {
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://www.zeffy.com/embed/v2/zeffy-embed.js"]'
    );

    if (existingScript) return;

    const script = document.createElement('script');
    script.src = 'https://www.zeffy.com/embed/v2/zeffy-embed.js';
    script.async = true;

    script.onerror = () => {
      document
        .querySelectorAll<HTMLElement>('[data-zeffy-embed-fallback]')
        .forEach((element) => {
          element.style.display = 'block';

          element
            .querySelectorAll<HTMLIFrameElement>(
              'iframe[data-zeffy-embed-src]'
            )
            .forEach((iframe) => {
              const src = iframe.getAttribute('data-zeffy-embed-src');

              if (src) {
                iframe.src = src;
              }
            });
        });
    };

    document.body.appendChild(script);
  }, []);

  return (
    <div
      style={{
        width: '500px',
        maxWidth: '500px',
        marginLeft: 'auto',
        marginRight: '4rem',
      }}
    >
      <div
        data-zeffy-embed
        data-form-url="/embed/donation-form/community-funding"
      ></div>

      <div
        data-zeffy-embed-fallback
        style={{
          display: 'none',
          width: '100%',
        }}
      >
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            height: '200px',
            maxWidth: '500px',
            width: '100%',
          }}
        >
          <iframe
            title="Donation form powered by Zeffy"
            style={{
              position: 'absolute',
              border: 0,
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              width: '100%',
              height: '100%',
            }}
            data-zeffy-embed-src="https://www.zeffy.com/embed/donation-form/community-funding"
            allow="payment"
            allowTransparency
          />
        </div>
      </div>
    </div>
  );
};

export default ZeffyEmbed;