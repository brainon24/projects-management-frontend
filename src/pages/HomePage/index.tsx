import { Button } from '../../components/Button';
import { BLOG_URL, Header } from '../../components/Header'
import { WhatsAppButton } from '../../components/WhatsAppButton';
import { ImageSlider, SlideImage } from '../../components/ImageSlider';
import { Footer } from '../../components/Footer';
import { Grid } from '../../components/Grid';

import styles from './styles.module.css'
import { HowWeDoItTimeline } from '../../components/HowWeDoItTimeline';

import desktopBanner1 from '../../assets/banners/desktop-banner-1.jpg'
import desktopBanner2 from '../../assets/banners/desktop-banner-2.jpg'
import desktopBanner3 from '../../assets/banners/desktop-banner-3.jpg'
import mobileBanner1 from '../../assets/banners/mobile-banner-1.jpg'
import mobileBanner2 from '../../assets/banners/mobile-banner-2.jpg'
import mobileBanner3 from '../../assets/banners/mobile-banner-3.jpg'
import { HomeServices } from '../../components/HomeServices';

import hilo from '../../assets/logos/allies/hilo.jpg'
import kbx from '../../assets/logos/allies/kbx.png'
import mb from '../../assets/logos/allies/mb.jpg'
import pe from '../../assets/logos/allies/pe.jpg'
import natalia from '../../assets/logos/allies/natalia.jpeg'

import { diagnosticFormLink } from '../../data/services';
import { useAnchorNavigation } from '../../hooks/useAnchorNavigation';


export const HomePage = () => {

  const { handleAnchorClick } = useAnchorNavigation();

  // Desktop -> 1280px x 400px & Mobile -> 650px x 400px
  const desktopBanners: SlideImage[] = [
    {
      src: desktopBanner1,
      alt: "Desktop Banner 1",
      backgroundColor: '#e2f7f6'
    },
    {
      src: desktopBanner2,
      alt: "Desktop Banner 2", 
      backgroundColor: '#d3d2d2'
    },
    {
      src: desktopBanner3,
      alt: "Desktop Banner 3", 
      backgroundColor: '#fff3da'
    },
  ];

  const mobileBanners: SlideImage[] = [
    {
      src: mobileBanner1,
      alt: "Mobile Banner 1",
      backgroundColor: '#e2f7f6'
    },
    {
      src: mobileBanner2,
      alt: "Mobile Banner 2",
      backgroundColor: '#d3d2d2'
    },
    {
      src: mobileBanner3,
      alt: "Mobile Banner 3",
      backgroundColor: '#fff3da'
    },
  ];  

  return (
    <div id='home'>
      <Header />
      <div className={styles.container}>
        <ImageSlider 
          images={desktopBanners} 
          autoplayDelay={90000}
          showDesktopOnly={true}
          className={styles.desktopBanners}
        />

        <ImageSlider 
          images={mobileBanners} 
          autoplayDelay={90000}
          showMobileOnly={true}
          className={styles.mobileBanners}
        />

        <h2 className={styles.connectionsSubtitle}>Tu equipo de comunicación estratégica para hacer visible tu negocio y consolidarlo como marca.</h2>
        <p className={styles.connectionText}>Integramos análisis, creatividad y acompañamiento personalizado, en una sola plataforma, para impulsar la confianza, preferencia y rentabilidad de tu empresa.</p>
        <div className={styles.connectionButtonsContainer}>
          <Button 
            onClick={() => window.open(diagnosticFormLink, '_blank')}
          >Solicitar diagnóstico gratuito</Button>
          <Button 
            variant='border'
            onClick={(event) => {
              handleAnchorClick(event, '/#services');
            }}
          >Ver servicios</Button>
        </div>

        <div id='about'>
          <Grid 
            title=""
            items={[
              {
                id: "quienes-somos",
                title: "¿Quiénes somos?",
                subtitle: "Plataforma de Conexiones de Marca",
                description: "Somos la Brand-Connection Platform que conecta a las MiPymes con la estrategia y una ejecución profesional que necesitan para ser visibles, relevantes y rentables.",
                icon: "rocket-02"
              },
              {
                id: "que-hacemos",
                title: "¿Qué hacemos?",
                subtitle: "Estrategia integral de comunicación",
                description: "Planeamos, conceptualizamos, diseñamos y producimos campañas ejecutables en medios on y offline con acompañamiento en la implementación.",
                icon: "line-chart-up-02",
                backgroundColor: "var(--green-light)"
              },
              {
                id: "objetivo",
                title: "¿Cuál es nuestro objetivo?",
                subtitle: "Inversión que genera resultados",
                description: "Que cada inversión en comunicación se traduzca en reconocimiento y ventas medibles para tu empresa.",
                icon: "presentation-chart-01"
              }
            ]}
            variant="about"
            className={styles.aboutContainer}
            style={{
              padding: '70px 0 0 0',
              margin: 0
            }}
          />
        </div>
      </div>

      <div className={styles.howWeDoItTimelineContainerBg}>
        <div className={styles.container} style={{ marginTop: 50 }}>
          <div className={styles.howWeDoItTimelineContainer}>
            <h3>Cómo lo hacemos</h3>
            <HowWeDoItTimeline />
          </div>
        </div>
      </div>

      <div id='services'>
        <div className={styles.container}>
          <h2 
            className={styles.sectionHead}
          >Así activamos y visibilizamos la estrategia de comunicación de tu negocio.</h2>
          <p className={styles.servicesDescription}>
            Olvídate de esfuerzos aislados. Articulamos branding (Identidad), producción y pauta digital bajo una misma hoja de ruta para que tu negocio destaque, genere confianza y venda mejor.
          </p>
          <HomeServices />
        </div>
      </div>

      <div className={styles.impactBannerContainer}>
        <div className={styles.container}>
          <div className={styles.impactBanner}>
            <p className={styles.impactBannerTitle}>
              ¿Qué tanto está impactando la comunicación del negocio, su visibilidad y sus ventas?
            </p>
            <Button 
              style={{
              fontSize: '0.85rem',
              }}
              onClick={() => window.open(diagnosticFormLink, '_blank')}>Diagnóstico Gratuito</Button>
          </div>
        </div>
      </div>

      <Grid
        title="Tu plan de acción ejecutado por un equipo de especialistas."
        subtitle="Articulamos el talento de empresas aliadas que comparten nuestro compromiso con tu negocio, asegurando que la estrategia cobre vida con cercanía, excelencia y resultados medibles."
        items={[
          {
            id: "Hilo",
            title: "Hilo",
            image: hilo
          },
          {
            id: "Kubbox",
            title: "Kubbox",
            image: kbx
          },
          {
            id: "Marlon-BC",
            title: "Marlon BC",
            image: mb
          },
          {
            id: "Proyectos-Especiales",
            title: "Proyectos Especiales",
            image: pe
          },
          {
            id: "Natalia",
            title: "Natalia Artuz",
            image: natalia
          },
        ]}
        variant="clients"
        backgroundColor="#f8f9fa"
        style={{
          padding: '80px 0',
          margin: 0
        }}
        action={{
          label: "Visitar el blog",
          href: BLOG_URL
        }}
      />

      <div id='contact'>
        <Footer />
      </div>

      <WhatsAppButton 
        message="Hola, me interesa conocer más sobre los servicios de brainon24"
      />
    </div>
  )
}
