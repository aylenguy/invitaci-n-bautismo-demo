"use client";

import ConfirmModal from "./ConfirmModal";
import GiftModal from "./GiftModal";
import Image from "next/image";
import localFont from "next/font/local";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  MapPin,
  Camera,
  HeartHandshake,
  Gift,
  Play,
  Pause,
  Church,
  Clock3,
} from "lucide-react";

const fuente = localFont({
  src: "../public/fonts/fuente.ttf",
});

const eventDate = new Date(2026, 7, 10, 11, 0, 0); // 10 agosto 2026 - 11:00

const COLORS = {
  bg: "#f6f3f0",
  white: "#ffffff",
  section: "#a88966",
  sectionDark: "#8f7355",
  text: "#8f7355",
  textSoft: "#b39b82",
  border: "#e7ddd2",
};

function useCountdown(targetDate: Date) {
  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

function CountdownItem({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center justify-center">
      <span className="text-[26px] font-light leading-none tracking-tight text-[#a88966] sm:text-5xl md:text-7xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-2 text-[9px] uppercase tracking-[0.14em] text-[#b39b82] sm:mt-3 sm:text-xs md:text-sm">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span className="hidden text-2xl font-light leading-none text-[#d2c2b1] sm:block md:text-5xl">
      :
    </span>
  );
}

function SectionTitle({
  icon,
  children,
  light = false,
}: {
  icon: ReactNode;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full border shadow-sm md:mb-5 md:h-14 md:w-14 ${
          light
            ? "border-white/50 bg-white/10 backdrop-blur-sm"
            : "border-[#eadfd3] bg-white"
        }`}
      >
        {icon}
      </div>

      <h2
        className={`text-center text-base font-light uppercase tracking-[0.22em] sm:text-xl md:text-2xl md:tracking-[0.25em] ${
          light ? "text-white" : "text-[#8f7355]"
        }`}
      >
        {children}
      </h2>
    </div>
  );
}

function SectionCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[24px] border border-[#eadfd3] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] md:rounded-[28px] md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

export default function Page() {
  const [entered, setEntered] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [openGiftModal, setOpenGiftModal] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const countdown = useCountdown(eventDate);

  const countdownItems = useMemo(
    () => [
      { value: countdown.days, label: "Días" },
      { value: countdown.hours, label: "Horas" },
      { value: countdown.minutes, label: "Minutos" },
      { value: countdown.seconds, label: "Segundos" },
    ],
    [countdown]
  );

  useEffect(() => {
    if (!entered || !audioRef.current) return;

    if (musicPlaying) {
      audioRef.current.play().catch(() => {
        setMusicPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [entered, musicPlaying]);

  const toggleMusic = () => {
    setMusicPlaying((prev) => !prev);
  };

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#f6f3f0] text-[#8f7355]"
      style={{ backgroundColor: COLORS.bg }}
    >
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/bautismo.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.section
            key="intro"
            initial={{ opacity: 0.01 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative flex min-h-screen items-center justify-center bg-[#f6f3f0] px-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.98),rgba(246,243,240,1))]" />

            <motion.div
              initial={{ opacity: 0.01, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#b39b82] sm:text-sm">
                Mi bautismo
              </p>

              <h1
                className={`${fuente.className} mt-4 text-5xl leading-[1.05] tracking-[0.08em] text-[#8f7355] sm:text-6xl md:text-7xl lg:text-[88px]`}
              >
                Gian
              </h1>

              <p className="mt-6 max-w-2xl text-[11px] uppercase tracking-[0.18em] text-[#b39b82] sm:text-sm md:text-lg">
                Te invitamos a compartir este momento tan especial
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={() => setEntered(true)}
                className="mt-10 border border-[#ccb8a2] bg-[#a88966] px-8 py-3 text-sm uppercase tracking-[0.1em] text-white transition hover:bg-[#8f7355] sm:px-10 md:text-base"
              >
                Ingresar
              </motion.button>
            </motion.div>
          </motion.section>
        ) : (
          <motion.section
            key="card"
            initial={{ opacity: 0.01, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative min-h-screen bg-[#f6f3f0]"
          >
            <button
              onClick={toggleMusic}
              className="fixed right-3 top-3 z-50 flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#8f7355] shadow-md backdrop-blur-sm transition hover:bg-white sm:right-4 sm:top-4 sm:px-4 sm:text-[11px]"
            >
              {musicPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
{/* HERO */}
<section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden sm:h-[65vh] md:h-[75vh]">
  <Image
    src="/images/hero-4.jpg"
    alt="Bautismo"
    fill
    priority
    className="object-cover object-center"
  />

  <div className="absolute inset-0 bg-white/20" />

  {/* MÁS ABAJO */}
  <div className="absolute inset-0 flex items-end justify-center px-6 pb-24 text-center md:pb-32">
    <motion.div
      initial={{ opacity: 0.01, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="max-w-4xl"
    >
      
      
   

    </motion.div>
  </div>
</section>

           {/* COUNTDOWN */}
<section className="relative z-10 w-full bg-white py-14 text-center md:py-24">
  <div className="mx-auto max-w-6xl px-4">

    {/* TITULO */}
    <h1
      className={`${fuente.className} text-4xl text-[#a88966] sm:text-5xl md:text-6xl`}
    >
      Gian
    </h1>

    {/* LÍNEA */}
    <div className="mx-auto mt-3 h-[1px] w-16 bg-[#a88966]" />

    {/* SUBTÍTULO */}
    <p className="mt-2 text-[10px] tracking-[0.3em] text-[#a88966] md:text-xs">
      MI BAUTISMO
    </p>

    {/* COUNTDOWN BOX */}
    <div className="mx-auto mt-10 max-w-5xl rounded-[28px] bg-white px-2 py-6 shadow-[0_10px_30px_rgba(168,137,102,0.08)] sm:px-4 md:px-6 md:py-8">
      <div className="mx-auto flex w-full items-center justify-between gap-1 sm:gap-4 md:gap-8">
        {countdownItems.map((item, index) => (
          <div
            key={item.label}
            className="flex min-w-0 flex-1 items-center justify-center gap-1 sm:gap-4 md:gap-8"
          >
            <CountdownItem value={item.value} label={item.label} />
            {index < countdownItems.length - 1 ? <Separator /> : null}
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

            {/* FRASE 1 */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#a88966] py-14 md:py-16"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),rgba(168,137,102,1))]" />
              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <p className="mx-auto max-w-3xl text-[11px] uppercase tracking-[0.16em] text-white md:text-sm">
                  Hay recuerdos que brillan para siempre... y este será uno de
                  ellos
                </p>
              </div>
            </motion.section>

         {/* GALERÍA 1 - CARRUSEL */}
<motion.section
  initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative bg-white py-6 overflow-hidden"
>
  <motion.div
    className="flex gap-2 w-max"
    animate={{ x: ["0%", "-50%"] }}
    transition={{
      duration: 18,
      ease: "linear",
      repeat: Infinity,
    }}
  >
    {[
      "/images/bebe-4.jpg",
      "/images/bebe-2.jpg",
      "/images/bebe-1.jpg",
      "/images/bebe-4.jpg",
      "/images/bebe-2.jpg",
      "/images/bebe-1.jpg",
    ].map((src, index) => (
      <div
        key={index}
        className="relative w-[70vw] h-[90vw] sm:w-[45vw] sm:h-[60vw] md:w-[30vw] md:h-[420px] flex-shrink-0 overflow-hidden rounded-xl"
      >
        <Image
          src={src}
          alt={`Foto ${index + 1}`}
          fill
          className="object-cover"
        />
      </div>
    ))}
  </motion.div>
</motion.section>
            {/* CUANDO */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#a88966] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),rgba(168,137,102,1))]" />

              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  light
                  icon={<Clock3 size={22} className="text-white" />}
                >
                  Cuándo
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p
                    className={`${fuente.className} text-2xl text-white md:text-4xl`}
                  >
                    10 de agosto 2026
                  </p>

                  <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/90 md:text-sm">
                    11:00 hs
                  </p>
                </div>
              </div>
            </motion.section>

            {/* DONDE */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative bg-white py-16 md:py-20"
            >
              <div className="mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  icon={<Church size={22} className="text-[#8f7355]" />}
                >
                  Dónde
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p
                    className={`${fuente.className} text-2xl text-[#8f7355] md:text-4xl`}
                  >
                    Parroquia 
                  </p>

                  <p className="mt-4 text-sm text-[#b39b82] md:text-base">
                    Cochabamba 1123
                    <br />
                    Rosario
                  </p>

                  <a
                    href="https://maps.google.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-block border border-[#d9c8b6] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#8f7355] transition hover:bg-[#8f7355] hover:text-white md:text-xs"
                  >
                    Ver ubicación
                  </a>
                </div>
              </div>
            </motion.section>

            

            {/* REGALO */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#a88966] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),rgba(168,137,102,1))]" />

              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  light
                  icon={<Gift size={22} className="text-white" />}
                >
                  Regalo
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p className="mx-auto max-w-xl text-sm text-white/90 md:text-base">
                    Nada es más importante que tu compañía en este día tan
                    especial. Si además querés hacernos un regalo, podés hacerlo
                    aquí.
                  </p>

                  <button
                    onClick={() => setOpenGiftModal(true)}
                    className="mt-8 inline-block border border-white px-8 py-3 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-[#8f7355]"
                  >
                    Ver datos
                  </button>
                </div>
              </div>

              <GiftModal
                open={openGiftModal}
                onClose={() => setOpenGiftModal(false)}
              />
            </motion.section>

            {/* COMPARTIR FOTOS */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative bg-white py-16 md:py-20"
            >
              <div className="mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  icon={<Camera size={22} className="text-[#8f7355]" />}
                >
                  Quiero ver tus fotos
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p className="mx-auto max-w-xl text-sm text-[#b39b82] md:text-base">
                    Después del evento podés compartir conmigo tus mejores
                    recuerdos.
                  </p>

                  <a
                    href="https://drive.google.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-block bg-[#a88966] px-8 py-3 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-[#8f7355]"
                  >
                    Subir aquí
                  </a>
                </div>
              </div>
            </motion.section>

            {/* CONFIRMAR ASISTENCIA */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#a88966] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),rgba(168,137,102,1))]" />

              <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
                <SectionTitle
                  light
                  icon={<HeartHandshake size={22} className="text-white" />}
                >
                  Confirmá tu asistencia
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p className="mx-auto max-w-xl text-sm text-white/90 md:text-base">
                    Por favor, confirmá tu asistencia antes del 1 de agosto de
                    2026.
                  </p>

                  <button
                    onClick={() => setOpenModal(true)}
                    className="mt-8 inline-block bg-white px-8 py-3 text-sm uppercase tracking-[0.16em] text-[#8f7355] transition hover:bg-[#f5efe8]"
                  >
                    Confirmar
                  </button>
                </div>
              </div>

              <ConfirmModal
                open={openModal}
                onClose={() => setOpenModal(false)}
              />
            </motion.section>

            {/* FOTO FINAL */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="bg-[#f6f3f0] px-6 py-16 text-center md:py-20"
            >
              <p className="mb-10 text-[10px] uppercase tracking-[0.22em] text-[#b39b82] sm:text-xs md:tracking-[0.28em]">
                Un día lleno de amor, bendición y alegría
              </p>

              <div className="mx-auto max-w-4xl">
                <div className="relative h-[320px] overflow-hidden rounded-[28px] md:h-[540px]">
                  <Image
                    src="/images/hero-4.jpg"
                    alt="Foto final"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <p
                className={`${fuente.className} mt-10 text-2xl text-[#8f7355] md:text-4xl`}
              >
                ¡Te espero!
              </p>
            </motion.section>

            {/* FOOTER */}
            <section className="relative z-10 bg-[#a88966] px-6 pb-12 pt-6 text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/80 sm:text-xs md:tracking-[0.28em]">
                Mi Bautismo · 10.08.2026
              </p>
            </section>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}