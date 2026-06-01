import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import PublicHeader from '../../components/PublicHeader';
import {
  FaArrowRight,
  FaTools,
  FaLaptopCode,
  FaFlask,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebookF,
} from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

export default function Home() {
  const { user } = useAuth();
  const [activeSlide, setActiveSlide] = useState(0);
  const heroSlides = ['/m1.png', '/me2.png', '/me5.png', '/qr1.png', '/qr2.png', '/qr3.png', '/qr4.png', '/qr5.png','/jacques.png'];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const portalPath =
    user?.role === 'admin'
      ? '/admin'
      : user?.role === 'student'
        ? '/student'
        : user?.role === 'parent'
          ? '/parent'
          : user?.role === 'stakeholder'
            ? '/stakeholder'
            : '/login';
  const portalLabel = user ? `${user.role[0].toUpperCase()}${user.role.slice(1)} Portal` : 'Portal Login';

  const programs = [
    {
      title: 'Technical Workshops',
      desc: 'Hands-on instruction in electricals, fabrication, and construction practice.',
      icon: <FaTools className="text-xl" />,
      to: '/course/physics',
    },
    {
      title: 'ICT and Computing',
      desc: 'Digital literacy, practical computing, and foundational software skills.',
      icon: <FaLaptopCode className="text-xl" />,
      to: '/course/computer-studies',
    },
    {
      title: 'Science and Academics',
      desc: 'Strong mathematics and science preparation for advanced pathways.',
      icon: <FaFlask className="text-xl" />,
      to: '/course/mathematics',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <PublicHeader />

      <section className="relative overflow-hidden bg-slate-900 px-6 pb-20 pt-20 text-white md:px-10">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:p-8">
            <p className="mb-4 inline-block rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-200">
              Future-Ready Education
            </p>
            <h2 className="mb-5 text-4xl font-black leading-tight md:text-5xl">Practical Skills. Strong Academics. Real Opportunity.</h2>
            <p className="mb-8 max-w-xl text-slate-300">
              GS Kiyanzi TSS prepares learners for careers, entrepreneurship, and higher education through balanced technical and academic training.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-7 py-3 text-sm font-bold uppercase tracking-wide text-slate-900 transition hover:bg-amber-200">
                Apply Now <FaArrowRight />
              </Link>
              <Link to="/about" className="rounded-full border border-white/50 px-7 py-3 text-sm font-bold uppercase tracking-wide transition hover:bg-white hover:text-slate-900">
                Explore School
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-800/40 p-3">
              <img
                src={heroSlides[activeSlide]}
                alt="GS Kiyanzi TSS students in a practical learning session"
                className="h-[320px] w-full rounded-2xl object-cover md:h-[420px]"
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-b-2xl bg-gradient-to-t from-slate-950/80 to-transparent p-4">
                <p className="text-sm font-semibold text-white">Learning by doing at GS Kiyanzi TSS</p>
                <p className="text-xs text-slate-300">Technical practice, teamwork, and digital skills in one environment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <h3 className="text-3xl font-black text-slate-900">Programs Built for Impact</h3>
          <p className="mt-2 max-w-2xl text-slate-600">A curriculum designed to build competence, confidence, and leadership.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {programs.map((program) => (
              <Link
                key={program.title}
                to={program.to}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">{program.icon}</div>
                <h4 className="text-xl font-bold text-slate-900">{program.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{program.desc}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-cyan-700 group-hover:text-cyan-800">Open program</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-16 text-center text-white md:px-10">
        <h3 className="text-3xl font-black">Ready to Join GS Kiyanzi TSS?</h3>
        <p className="mx-auto mt-3 max-w-2xl text-slate-300">Admissions are open. Start your application today.</p>
        <Link to="/admissions" className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-300 px-8 py-3 text-sm font-bold uppercase tracking-wide text-slate-900 transition hover:bg-amber-200">
          Start Application <FaArrowRight />
        </Link>
      </section>

      <footer className="relative overflow-hidden bg-slate-950 px-6 pb-6 pt-14 text-slate-300 md:px-10">
        <div className="pointer-events-none absolute -left-16 top-0 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="mx-auto grid w-full max-w-6xl gap-10 border-b border-white/10 pb-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src="/logo2.png" alt="GS Kiyanzi TSS logo" className="h-12 w-12 rounded-full border border-amber-300/40 object-cover" />
              <div>
                <p className="text-sm font-black tracking-[0.2em] text-amber-300">GS KIYANZI TSS</p>
                <h4 className="mt-1 text-2xl font-bold text-white">Technical Secondary School</h4>
              </div>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">Building disciplined and skillful graduates through technical education and academic excellence.</p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</p>
            <div className="mt-4 space-y-2 text-sm">
              <Link to="/" className="block transition hover:text-amber-300">Home</Link>
              <Link to="/about" className="block transition hover:text-amber-300">About</Link>
              <Link to="/admissions" className="block transition hover:text-amber-300">Admissions</Link>
              <Link to={portalPath} className="block transition hover:text-amber-300">{portalLabel}</Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white">Contact</p>
            <div className="mt-4 space-y-2 text-sm text-slate-400">
              <p className="inline-flex items-center gap-2"><FaMapMarkerAlt /> Kiyanzi, Uganda</p>
              <p className="inline-flex items-center gap-2"><FaPhoneAlt /> +256 700 000 000</p>
              <p className="inline-flex items-center gap-2"><MdEmail /> info@kiyanzi.ac.ug</p>
              <a href="https://wa.me/256793483322" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-emerald-300"><FaWhatsapp /> WhatsApp: 0793483322</a>
              <a href="https://facebook.com/gskiyanzitss" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-cyan-300"><FaFacebookF /> Facebook: GS Kiyanzi TSS</a>
              <p>Developer: Jacques</p>
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 pt-5 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright {new Date().getFullYear()} GS Kiyanzi TSS. All rights reserved.</p>
          <p>Excellence. Integrity. Innovation. Community.</p>
        </div>
      </footer>
    </div>
  );
}
