import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FaArrowLeft,
  FaBookOpen,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaDownload,
  FaPlayCircle,
  FaTasks,
  FaUserGraduate,
} from 'react-icons/fa';

const catalog = {
  mathematics: {
    title: 'Mathematics',
    code: 'MTH-204',
    instructor: 'Mr. Kato Samuel',
    progress: 68,
    lessons: [
      { title: 'Algebraic Expressions', duration: '45 min', status: 'Completed' },
      { title: 'Quadratic Equations', duration: '50 min', status: 'Completed' },
      { title: 'Functions and Graphs', duration: '55 min', status: 'In Progress' },
      { title: 'Statistics Basics', duration: '40 min', status: 'Pending' },
    ],
    assignments: [
      { title: 'Worksheet: Linear Equations', due: 'Mar 02, 2026', status: 'Submitted' },
      { title: 'Quiz: Graph Interpretation', due: 'Mar 06, 2026', status: 'Open' },
    ],
    resources: ['Formula Handbook.pdf', 'Term 1 Revision Sheet.pdf', 'Past Papers Pack.pdf'],
  },
  physics: {
    title: 'Physics',
    code: 'PHY-211',
    instructor: 'Ms. Namukasa Irene',
    progress: 52,
    lessons: [
      { title: 'Motion and Force', duration: '48 min', status: 'Completed' },
      { title: 'Work, Energy and Power', duration: '52 min', status: 'In Progress' },
      { title: 'Electric Circuits', duration: '50 min', status: 'Pending' },
      { title: 'Waves and Sound', duration: '46 min', status: 'Pending' },
    ],
    assignments: [
      { title: 'Lab Report: Motion Experiment', due: 'Mar 04, 2026', status: 'Open' },
      { title: 'Problem Set: Energy', due: 'Mar 09, 2026', status: 'Open' },
    ],
    resources: ['Lab Safety Guide.pdf', 'Physics Constants Sheet.pdf', 'Practical Rubric.pdf'],
  },
  'computer-studies': {
    title: 'Computer Studies',
    code: 'CST-117',
    instructor: 'Mr. Musoke Denis',
    progress: 79,
    lessons: [
      { title: 'Computer Hardware Basics', duration: '38 min', status: 'Completed' },
      { title: 'Operating Systems', duration: '44 min', status: 'Completed' },
      { title: 'Intro to Programming', duration: '60 min', status: 'In Progress' },
      { title: 'Web Fundamentals', duration: '58 min', status: 'Pending' },
    ],
    assignments: [
      { title: 'Practical: File Management', due: 'Mar 01, 2026', status: 'Submitted' },
      { title: 'Mini Project: Simple Web Page', due: 'Mar 08, 2026', status: 'Open' },
    ],
    resources: ['Keyboard Shortcuts.pdf', 'HTML Quick Guide.pdf', 'Programming Exercises.zip'],
  },
};

export default function CoursePage() {
  const { id } = useParams();
  const { user } = useAuth();

  const course = catalog[id] || {
    title: 'General Course',
    code: 'CRS-000',
    instructor: 'Department Team',
    progress: 0,
    lessons: [],
    assignments: [],
    resources: [],
  };

  const dashboardPath = user?.role === 'admin' ? '/admin/lms' : '/student/courses';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden border-b border-white/10 bg-slate-900 px-6 pb-14 pt-8 text-white md:px-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="mx-auto w-full max-w-6xl">
          <Link to={dashboardPath} className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-amber-300">
            <FaArrowLeft /> Back to Courses
          </Link>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <FaBookOpen /> {course.code}
              </p>
              <h1 className="mt-4 text-4xl font-black tracking-tight">{course.title}</h1>
              <p className="mt-2 inline-flex items-center gap-2 text-slate-300">
                <FaUserGraduate /> Instructor: {course.instructor}
              </p>
            </div>

            <div className="w-full max-w-xs rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Course Progress</p>
              <p className="mt-2 text-3xl font-black text-amber-300">{course.progress}%</p>
              <div className="mt-3 h-2 w-full rounded-full bg-white/15">
                <div className="h-2 rounded-full bg-amber-300" style={{ width: `${course.progress}%` }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="mb-5 inline-flex items-center gap-2 text-xl font-bold text-slate-900">
              <FaPlayCircle className="text-cyan-700" />
              Lessons
            </h2>
            <div className="space-y-3">
              {course.lessons.length ? (
                course.lessons.map((lesson) => (
                  <div key={lesson.title} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div>
                      <p className="font-semibold text-slate-900">{lesson.title}</p>
                      <p className="mt-1 inline-flex items-center gap-2 text-xs text-slate-500">
                        <FaClock /> {lesson.duration}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        lesson.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : lesson.status === 'In Progress'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {lesson.status}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">No lessons yet.</p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 inline-flex items-center gap-2 text-xl font-bold text-slate-900">
              <FaTasks className="text-cyan-700" />
              Assignments
            </h2>
            <div className="space-y-3">
              {course.assignments.length ? (
                course.assignments.map((assignment) => (
                  <div key={assignment.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="font-semibold text-slate-900">{assignment.title}</p>
                    <p className="mt-2 inline-flex items-center gap-2 text-xs text-slate-500">
                      <FaCalendarAlt /> Due {assignment.due}
                    </p>
                    <p
                      className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                        assignment.status === 'Submitted' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      <FaCheckCircle />
                      {assignment.status}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">No assignments yet.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-12 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Resources</h3>
            <div className="mt-4 space-y-2">
              {course.resources.length ? (
                course.resources.map((resource) => (
                  <button
                    type="button"
                    key={resource}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700"
                  >
                    {resource}
                    <FaDownload />
                  </button>
                ))
              ) : (
                <p className="text-sm text-slate-500">No resources uploaded yet.</p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Announcements</h3>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Weekly discussion and Q&A is every Thursday at 4:00 PM. Prepare your questions before the session.
            </div>
            <div className="mt-3 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-900">
              New learning resources are added every Monday. Check this page regularly.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
