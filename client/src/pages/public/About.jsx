import { Link } from 'react-router-dom';
import PublicHeader from '../../components/PublicHeader';
import { FaBullseye, FaEye, FaShieldAlt, FaLightbulb, FaPeopleCarry, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp, FaFacebookF } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

export default function About() {
  const values = [
    {
      title: 'Excellence',
      desc: 'We set clear academic and technical standards, then support every learner to reach them.',
      practice: 'In practice: regular assessment, feedback, and improvement plans for students.',
      icon: <FaBullseye />,
    },
    {
      title: 'Integrity',
      desc: 'We act with honesty, discipline, and accountability in classrooms, workshops, and leadership.',
      practice: 'In practice: responsible conduct, fair decisions, and respect for school rules.',
      icon: <FaShieldAlt />,
    },
    {
      title: 'Innovation',
      desc: 'We encourage creative thinking, problem-solving, and modern teaching approaches.',
      practice: 'In practice: project-based learning, ICT integration, and hands-on technical work.',
      icon: <FaLightbulb />,
    },
    {
      title: 'Community',
      desc: 'We grow through teamwork with families, alumni, and local stakeholders.',
      practice: 'In practice: parent engagement, outreach activities, and service to society.',
      icon: <FaPeopleCarry />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <PublicHeader />

      <section className="bg-slate-900 px-6 py-20 text-white md:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-200">About GS Kiyanzi TSS</p>
          <h2 className="text-4xl font-black md:text-5xl">Shaping skilled and responsible citizens.</h2>
          <p className="mt-5 max-w-3xl text-slate-300">We are a technical secondary school committed to practical excellence, academic strength, and character development.</p>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700"><FaBullseye /></div>
            <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
            <p className="mt-3 text-slate-600">To provide quality technical and academic education that equips students with practical skills, strong values, and lifelong confidence.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700"><FaEye /></div>
            <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
            <p className="mt-3 text-slate-600">To be Uganda's leading technical secondary school producing graduates who are competent, innovative, and socially responsible.</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-6 py-16 md:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <h3 className="text-3xl font-black text-slate-900">Our Core Values</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
            These values guide how we teach, lead, and serve. They shape student character and define the culture of GS Kiyanzi TSS.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">{value.icon}</div>
                <h4 className="font-bold text-slate-900">{value.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{value.desc}</p>
                <p className="mt-3 text-xs font-medium leading-relaxed text-cyan-700">{value.practice}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center md:px-10">
        <h3 className="text-3xl font-black text-slate-900">Be Part of Our Story</h3>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">Join a school community focused on practical growth and future-ready learning.</p>
        <Link to="/admissions" className="mt-8 inline-flex items-center rounded-full bg-slate-900 px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-slate-800">
          Apply Today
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
              <Link to="/login" className="block transition hover:text-amber-300">Portal Login</Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white">Contact</p>
            <div className="mt-4 space-y-2 text-sm text-slate-400">
              <p className="inline-flex items-center gap-2"><FaMapMarkerAlt /> Kiyanzi, Kirehe</p>
              <p className="inline-flex items-center gap-2"><FaPhoneAlt /> +256 700 000 000</p>
              <p className="inline-flex items-center gap-2"><MdEmail /> info@kiyanzi.ac.ug</p>
              <a href="https://wa.me/256793483322" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-emerald-300"><FaWhatsapp /> WhatsApp: 0793483322</a>
              <a href="https://facebook.com/gskiyanzitss" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-cyan-300"><FaFacebookF /> Facebook: Wilson Dev</a>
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

