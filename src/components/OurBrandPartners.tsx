const brands = [
  {
    name: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    url: 'https://www.google.com',
  },
  {
    name: 'Facebook',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg',
    url: 'https://www.facebook.com',
  },
  {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    url: 'https://www.amazon.com',
  },
  {
    name: 'Netflix',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    url: 'https://www.netflix.com',
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    url: 'https://www.microsoft.com',
  },
  {
    name: 'Spotify',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg',
    url: 'https://www.spotify.com',
  },
  {
    name: 'Apple',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    url: 'https://www.apple.com',
  },
];

const OurBrandPartners = () => {
  return (
    <section id="ourbrand" className="pt-10 bg-white">
      <div className="overflow-hidden relative rounded-none p-6">
        <div className="flex animate-scroll gap-12 items-center w-max">
          {[...brands, ...brands].map((brand, index) => (
            <a
              key={index}
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              title={brand.name}
              className="group w-40 h-16 flex items-center justify-center bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-12 max-w-[80%] object-contain grayscale group-hover:grayscale-0 transition duration-300"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurBrandPartners;
