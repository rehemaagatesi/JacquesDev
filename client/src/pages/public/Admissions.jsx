import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import PublicHeader from '../../components/PublicHeader';
import { FaClipboardList, FaCalendarAlt, FaMoneyCheckAlt, FaCheckCircle, FaPhoneAlt, FaMapMarkerAlt, FaArrowRight, FaWhatsapp, FaFacebookF } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import BASE_URL from '../../utils/api';

export default function Admissions() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    dob: '',
    gender: '',
    parentName: '',
    parentContact: '',
    address: '',
    previousSchool: '',
    program: '',
    year: new Date().getFullYear(),
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [mailWarning, setMailWarning] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setMailWarning('');
    try {
      const { data } = await axios.post(`${BASE_URL}/students/requests`, form);
      if (data && data.emailSent === false && data.emailError) {
        setMailWarning(data.emailError);
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  const blocks = [
    {
      title: 'Trade Pathways',
      icon: <FaClipboardList />,
      items: ['Nursery', 'Primary', 'Secondary', 'TVET'],
    },
    {
      title: 'Featured Trade',
      icon: <FaCalendarAlt />,
      items: ['Software Development', 'Web Development', 'Programming Basics', 'Project-Based Learning'],
    },
    {
      title: 'Training Focus',
      icon: <FaMoneyCheckAlt />,
      items: ['Practical coding skills', 'Problem solving', 'Real-world projects', 'Career readiness'],
    },
  ];
  const inputClass =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <PublicHeader />

      <section className="bg-slate-900 px-6 py-20 text-white md:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-200">Admissions</p>
          <h2 className="text-4xl font-black md:text-5xl">Start your journey at GS Kiyanzi TSS.</h2>
          <p className="mt-5 max-w-3xl text-slate-300">Complete the admission form below and our team will contact you with next steps.</p>
        </div>
      </section>

      <section className="px-6 py-12 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-3">
          {blocks.map((section) => (
            <div key={section.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">{section.icon}</div>
              <h3 className="text-xl font-bold text-slate-900">{section.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {section.items.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <FaCheckCircle className="text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-16 md:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <h3 className="mb-2 text-center text-3xl font-black text-slate-900">Online Application Form</h3>
          <p className="mb-8 text-center text-sm text-slate-600">Fill all required details accurately to complete your application.</p>

          {submitted ? (
            <div className="mx-auto max-w-3xl rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
              <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <FaCheckCircle className="text-2xl" />
              </div>
              <h4 className="text-2xl font-bold text-emerald-700">Application Submitted</h4>
              <p className="mt-3 text-slate-600">
                Thank you, <strong>{form.fullName}</strong>. Your account request was sent to Admin for confirmation. We will reply using <strong>{form.parentContact}</strong>.
              </p>
              {mailWarning ? (
                <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                  Email notification warning: {mailWarning}
                </p>
              ) : null}
              <Link to="/" className="mt-6 inline-block rounded-full bg-slate-900 px-7 py-3 font-semibold text-white transition hover:bg-slate-800">
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="mb-4 text-base font-bold text-slate-900">Personal Information</h4>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium">Full Name</label>
                      <input className={inputClass} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Student full name" required />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Email</label>
                      <input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@email.com" required />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Password</label>
                      <input type="password" className={inputClass} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Create account password" minLength={6} required />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Date of Birth</label>
                      <input type="date" className={inputClass} value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} required />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Gender</label>
                      <select className={inputClass} value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} required>
                        <option value="">-- Select --</option>
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="mb-4 text-base font-bold text-slate-900">Parent / Guardian</h4>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Parent/Guardian Name</label>
                      <input className={inputClass} value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="Parent full name" required />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Contact Number</label>
                      <input className={inputClass} value={form.parentContact} onChange={(e) => setForm({ ...form, parentContact: e.target.value })} placeholder="+256..." required />
                    </div>
                    <div className="md:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium">Home Address</label>
                      <input className={inputClass} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Village / district / city" required />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="mb-4 text-base font-bold text-slate-900">Academic Details</h4>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Previous School</label>
                      <input className={inputClass} value={form.previousSchool} onChange={(e) => setForm({ ...form, previousSchool: e.target.value })} placeholder="Last school attended" required />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Applying For</label>
                      <select className={inputClass} value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} required>
                        <option value="">-- Select Class --</option>
                        {['Senior 1', 'Senior 2', 'Senior 3', 'Senior 4', 'Senior 5', 'Senior 6'].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {error ? <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p> : null}

                <button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-base font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70">
                  {submitting ? 'Submitting...' : <>Submit Application <FaArrowRight /></>}
                </button>
              </form>

              <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-lg font-bold text-slate-900">Application Guide</h4>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  Ensure names match your certificates and birth record.
                </div>
                <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-900">
                  Use an active phone number for parent/guardian follow-up.
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  Admissions Office hours: Monday to Friday, 8:00 AM to 5:00 PM.
                </div>
              </aside>
            </div>
          )}
        </div>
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

