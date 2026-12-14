import Footer from '../components/Footer';
import Canvas from '../components/Canvas';
import FAQ, { homeFAQs } from '../components/FAQ';
import Features from '../components/Features';
import Header from '../components/Header';
import LazyShow from '../components/LazyShow';
import MainHero from '../components/MainHero';
import MainHeroImage from '../components/MainHeroImage';
import Product from '../components/Product';
import SEO from '../components/SEO';
import {
  getOrganizationSchema,
  getWebSiteSchema,
  getFAQSchema,
} from '../components/JsonLd';

const App = () => {
  const homeSchema = [
    getOrganizationSchema(),
    getWebSiteSchema(),
    getFAQSchema(homeFAQs),
  ];

  return (
    <>
      <SEO
        canonical="/"
        description="Bandeira Disciplinada is a certified Portuguese AI software studio building JobJa (AI-assisted job application workspace) and DestinAI (ESCO-aligned AI career orientation and skills intelligence platform)."
        schemaData={homeSchema}
      />
      <Header />
      <div className={`grid gap-y-16 overflow-hidden`}>
        <div className={`relative`}>
          <div className="max-w-7xl mx-auto">
            <div
              className={`relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32`}
            >
              <MainHero />
            </div>
          </div>
          <MainHeroImage />
          <Canvas
            height={90}
            waveHeight={600}
            className="absolute bottom-0 w-full z-0 transform"
          />
        </div>
        <LazyShow>
          <>
            <Product />
            <Canvas height={100} />
          </>
        </LazyShow>
        <LazyShow>
          <Features />
        </LazyShow>
        <LazyShow>
          <FAQ />
        </LazyShow>
        <LazyShow>
          <>
            <Footer />
          </>
        </LazyShow>
      </div>
    </>
  );
};

export default App;
