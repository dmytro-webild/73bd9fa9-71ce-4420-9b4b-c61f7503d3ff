"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Portfolio",
          id: "portfolio",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Jardin du Boulevard"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Crafting Your Green Sanctuary"
      description="Jardin du Boulevard specializes in custom landscape design and precision maintenance for luxury residential properties."
      testimonials={[
        {
          name: "Sarah Miller",
          handle: "@smiller",
          testimonial: "Exceptional transformation of our backyard. Professional and reliable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-panorama-green-city-park-dawn_1127-3213.jpg?_wi=1",
          imageAlt: "luxury landscaping garden design",
        },
        {
          name: "John Doe",
          handle: "@jdoe",
          testimonial: "The best landscaping service in town. Highly recommend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-gardener-cutting-harvested-flower-garden_23-2148165213.jpg",
          imageAlt: "luxury landscaping garden design",
        },
        {
          name: "Emily Chen",
          handle: "@echen",
          testimonial: "Stunning attention to detail. Our garden is finally perfect.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-gardening-objects_23-2148060677.jpg?_wi=1",
          imageAlt: "luxury landscaping garden design",
        },
        {
          name: "Mark Roberts",
          handle: "@mroberts",
          testimonial: "Top-tier service and incredible botanical knowledge.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-checking-flowers_23-2148357546.jpg?_wi=1",
          imageAlt: "luxury landscaping garden design",
        },
        {
          name: "Lisa Wang",
          handle: "@lwang",
          testimonial: "The hardscaping is beautiful and perfectly integrated.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stone-path-with-grass-growing-up_1137-86.jpg?_wi=1",
          imageAlt: "luxury landscaping garden design",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-panorama-green-city-park-dawn_1127-3213.jpg?_wi=2"
      imageAlt="Luxurious landscaped backyard"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/male-friends-handshaking-outdoors_23-2149073970.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-smiley-man-outdoors_23-2149745572.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-looking-closely-girl-telling-story_259150-58932.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-looking-his-laughing-daughter-sitting-table_259150-59411.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-senior-couple-with-water-hose_23-2148256618.jpg",
          alt: "Client 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Sustainable Design",
        },
        {
          type: "text",
          text: "Precision Mowing",
        },
        {
          type: "text",
          text: "Modern Hardscaping",
        },
        {
          type: "text",
          text: "Organic Planting",
        },
        {
          type: "text",
          text: "Lush Landscapes",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Decades of Horticultural Expertise"
      description={[
        "Jardin du Boulevard is a boutique landscaping firm dedicated to elevating outdoor environments through sustainable design and meticulous care.",
        "Our team combines art and science to create functional, stunning spaces that reflect your unique lifestyle.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Lawn Maintenance",
          description: "Precision mowing and grass health care.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-gardening-objects_23-2148060677.jpg?_wi=2",
          titleImageSrc: "http://img.b2bpic.net/free-photo/top-view-flowerpots-gardening-fork_23-2148269607.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Garden Design",
          description: "Bespoke plantings and bed arrangements.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-checking-flowers_23-2148357546.jpg?_wi=2",
          titleImageSrc: "http://img.b2bpic.net/free-photo/overhead-view-male-gardener-trimming-seedling-plant-with-secateurs_23-2148165188.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Hardscaping",
          description: "Premium stone and path construction.",
          imageSrc: "http://img.b2bpic.net/free-photo/stone-path-with-grass-growing-up_1137-86.jpg?_wi=2",
          titleImageSrc: "http://img.b2bpic.net/free-photo/stone-surface-with-grass_23-2147625863.jpg",
          buttonText: "Learn More",
        },
      ]}
      title="Professional Landscaping Solutions"
      description="Comprehensive outdoor care and design services tailored to your property's needs."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardTwo
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Design",
          name: "Modern Backyard Oasis",
          price: "$12,000",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/darkhaired-man-using-portable-powered-leaf-blower-blow-beveled-leaves-from-footpath-back-yard_7502-10567.jpg",
        },
        {
          id: "p2",
          brand: "Design",
          name: "Zen Garden Courtyard",
          price: "$8,500",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-is-cutting-grass-with-hose_7502-9835.jpg",
        },
        {
          id: "p3",
          brand: "Design",
          name: "Executive Estate Lawn",
          price: "$15,000",
          rating: 5,
          reviewCount: "22",
          imageSrc: "http://img.b2bpic.net/free-photo/brown-wooden-bench-near-green-plants_250224-381.jpg",
        },
        {
          id: "p4",
          brand: "Design",
          name: "Terraced Hillside Garden",
          price: "$20,000",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/stone-road_1417-1558.jpg",
        },
        {
          id: "p5",
          brand: "Design",
          name: "Waterfront Landscape",
          price: "$18,000",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/man-uniform-glasses-gloves-pruning-bushes-garden_7502-9841.jpg",
        },
        {
          id: "p6",
          brand: "Design",
          name: "Modern Minimalist Yard",
          price: "$9,500",
          rating: 5,
          reviewCount: "9",
          imageSrc: "http://img.b2bpic.net/free-photo/gardening-beautiful-spring-flowers-with-garden-supplies_169016-1828.jpg",
        },
      ]}
      title="Featured Projects"
      description="See some of our recent landscape transformations."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          title: "Years Experience",
          items: [
            "Serving the community",
          ],
        },
        {
          id: "m2",
          value: "500+",
          title: "Projects Completed",
          items: [
            "Gardens and patios",
          ],
        },
        {
          id: "m3",
          value: "99%",
          title: "Client Satisfaction",
          items: [
            "Guaranteed results",
          ],
        },
      ]}
      title="Excellence in Numbers"
      description="Proven results for residential and commercial landscapes."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Jardin du Boulevard completely changed our property. Every season our lawn looks immaculate."
      rating={5}
      author="Alice Dupont"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-man-giving-red-rose-her-blonde-girlfriend_23-2147891108.jpg",
          alt: "Client A",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-couple-love-garden_23-2147986408.jpg",
          alt: "Client B",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-outdoors-portrait-young-cheerful-bearded-man-blue-t-shirt-smiling-working-garden-with-tools-cutting-leaves-watering-flowers_176420-19907.jpg",
          alt: "Client C",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-woman-cute-clothes-reaching-plants-greenhouse_197531-12330.jpg",
          alt: "Client D",
        },
        {
          src: "http://img.b2bpic.net/free-photo/mother-son-plating-together_23-2148943246.jpg",
          alt: "Client E",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Do you offer free consultations?",
          content: "Yes, we provide complimentary site assessments.",
        },
        {
          id: "faq-2",
          title: "What areas do you serve?",
          content: "We cover the entire greater boulevard area.",
        },
        {
          id: "faq-3",
          title: "Can you design custom plans?",
          content: "Absolutely, our designers specialize in bespoke blueprints.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-checking-greenhouse-agenda-needs_23-2148357533.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Answers to common queries about our landscaping process."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in touch"
      title="Start your landscape transformation"
      description="Ready to discuss your garden project? Sign up for a consultation."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Portfolio",
              href: "#portfolio",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Jardin du Boulevard"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
