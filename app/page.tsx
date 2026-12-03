import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

import SectionContainer from "@/components/ui/SectionContainer";
import ServiceCard from "@/components/ui/ServiceCard";
import HeroCarousel from "@/components/home/HeroCarousel";

import { ROUTES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Inicio",
  description:
    "DEVSA | Consultoría de TI en Perú. Arquitectura de software que impulsa el futuro empresarial.",
  path: "/",
  image: "/images/og-default.svg",
});

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
            {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-primary py-24 lg:py-32 text-on-primary overflow-hidden">

        <div className="container mx-auto">

          <div className="grid lg:grid-cols-2 gap-24 items-center">

            {/* Imagen */}

            <div className="relative order-2 lg:order-1">

              <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-white/5">

                <Image
                  src="/images/Equipo.jpg"
                  alt="Equipo de desarrolladores de DEVSA trabajando juntos en sus laptops"
                  fill
                  sizes="(min-width: 1024px) 1100px, 100vw"
                  quality={90}
                  className="object-cover"
                />

              </div>

            </div>

            {/* Texto */}

            <div className="order-1 lg:order-2">

              <span className="uppercase tracking-[.35em] text-secondary-container font-semibold">

                ¿Por qué elegir DEVSA?

              </span>

              <h2 className="mt-6 text-5xl font-bold leading-tight">

                Transformamos desafíos tecnológicos en ventajas competitivas.

              </h2>

              <div className="mt-14 space-y-10">

                {[
                  {
                    number: "01",
                    title: "Mentalidad de Socio",
                    description:
                      "Trabajamos como parte de su empresa para entender el negocio y proponer soluciones con impacto real.",
                  },
                  {
                    number: "02",
                    title: "Desarrolladores con Experiencia",
                    description:
                      "Nuestro equipo cuenta con amplia experiencia en proyectos empresariales de alta complejidad.",
                  },
                  {
                    number: "03",
                    title: "Calidad Internacional",
                    description:
                      "Aplicamos estándares globales en arquitectura, seguridad, calidad y desarrollo de software.",
                  },
                  {
                    number: "04",
                    title: "Inteligencia Artificial Aplicada",
                    description:
                      "Integramos IA en nuestros procesos para acelerar la entrega, automatizar tareas repetitivas y resolver problemas complejos con mayor rapidez y precisión.",
                  },
                ].map((item) => (

                  <div
                    key={item.number}
                    className="flex gap-6"
                  >

                    <div className="h-14 w-14 shrink-0 rounded-xl border border-secondary-container flex items-center justify-center font-bold text-secondary-container">

                      {item.number}

                    </div>

                    <div>

                      <h3 className="text-2xl font-semibold">

                        {item.title}

                      </h3>

                      <p className="mt-2 text-white/70 leading-8">

                        {item.description}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="bg-surface-container-low py-16">

        <div className="container mx-auto">

          <div className="grid gap-8 md:grid-cols-3">

            {[
              {
                number: "<48h",
                label: "Respuesta rápida",
                detail: "Primer contacto y orientación comercial",
              },
              {
                number: "IA +",
                label: "Inteligencia artificial",
                detail: "Automatización y soluciones inteligentes",
              },
              {
                number: "360°",
                label: "Soluciones tecnológicas",
                detail: "Software, consultoría e infraestructura",
              },
            ].map((item) => (

              <div
                key={item.label}
                className="rounded-2xl border border-outline-variant bg-white p-10 text-center shadow-sm"
              >

                <h3 className="text-4xl font-bold text-secondary">

                  {item.number}

                </h3>

                <p className="mt-3 uppercase tracking-widest text-sm text-on-surface-variant">

                  {item.label}

                </p>
                <p className="mt-2 text-sm text-on-surface-variant">

                  {item.detail}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= SERVICIOS ================= */}

      <SectionContainer>

        <div className="flex flex-col lg:flex-row justify-between items-end gap-10 mb-20">

          <div className="max-w-3xl">

            <span className="uppercase tracking-[.3em] text-secondary font-semibold">

              Nuestras Capacidades

            </span>

            <h2 className="mt-5 text-5xl font-bold text-primary leading-tight">

              Soluciones de ingeniería para empresas modernas.

            </h2>

          </div>

          <p className="max-w-md text-lg leading-8 text-on-surface-variant">

            Creamos plataformas tecnológicas escalables que ayudan a las
            organizaciones a crecer con seguridad, velocidad y eficiencia.

          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          <ServiceCard
            icon="settings_suggest"
            title="Consultoría IT"
            description="Auditorías, arquitectura empresarial y transformación digital."
            features={[
              "Arquitectura",
              "Seguridad",
              "Gobierno TI",
            ]}
          />

          <ServiceCard
            icon="cloud"
            title="Cloud Computing"
            description="Migración y optimización de infraestructura en AWS y Azure."
            features={[
              "AWS",
              "Azure",
              "DevOps",
            ]}
          />

          <ServiceCard
            icon="terminal"
            title="Software Factory"
            description="Desarrollo de aplicaciones web y móviles de misión crítica."
            features={[
              "React",
              "Spring Boot",
              "Microservicios",
            ]}
          />

        </div>

      </SectionContainer>

      {/* ================= CTA ================= */}

      <SectionContainer background="white">

        <div className="rounded-3xl bg-surface-container border border-outline-variant p-12 md:p-20 text-center shadow-soft">

          <h2 className="text-5xl font-bold text-primary">

            ¿Listo para transformar su empresa?

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-on-surface-variant">

            Conversemos sobre cómo nuestras soluciones pueden optimizar
            sus procesos, reducir costos y acelerar el crecimiento de su organización.

          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

            <Link
              href={ROUTES.CONTACT}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-10 py-5 text-on-primary font-semibold shadow-lg hover:scale-105 transition"
            >

              Agendar Consultoría

            </Link>

            <Link
              href={ROUTES.SERVICES}
              className="inline-flex items-center justify-center rounded-xl border border-outline bg-white px-10 py-5 font-semibold hover:bg-surface-container-high transition"
            >

              Ver Servicios

            </Link>

          </div>

        </div>

      </SectionContainer>

    </>
  );
}