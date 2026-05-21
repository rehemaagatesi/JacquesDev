import { Link } from 'react-router-dom';
import { FaArrowRight, FaBookOpen, FaCheckCircle, FaClock } from 'react-icons/fa';
import StudentLayout from '../../components/StudentLayout';

const courses = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    progress: 68,
    assignments: 2,
    status: 'In Progress',
    summary: 'Algebra, graphs, and statistics for strong analytical thinking.',
  },
  {
    id: 'physics',
    name: 'Physics',
    progress: 52,
    assignments: 2,
    status: 'In Progress',
    summary: 'Motion, energy, electricity, and practical scientific application.',
  },
  {
    id: 'computer-studies',
    name: 'Computer Studies',
    progress: 79,
    assignments: 1,
    status: 'Active',
    summary: 'Hardware, systems, and practical programming fundamentals.',
  },
];

export default function MyCourses() {
  return (
    <StudentLayout>
      <section className="border-b border-slate-200 bg-white px-6 py-8 md:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <h1 className="text-3xl font-black text-slate-900">My Courses</h1>
          <p className="mt-2 text-slate-600">Open a course to view lessons, resources, and assignments.</p>
        </div>
      </section>

      <section className="px-6 py-8 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              to={`/course/${course.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                <FaBookOpen />
              </div>
              <h2 className="text-xl font-bold text-slate-900">{course.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>

              <div className="mt-4 h-2 rounded-full bg-slate-200">
                <div className="h-2 rounded-full bg-amber-300" style={{ width: `${course.progress}%` }} />
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-600">{course.progress}% completed</p>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
                <span className="inline-flex items-center gap-1"><FaClock /> {course.assignments} assignments</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-700">
                  <FaCheckCircle />
                  {course.status}
                </span>
              </div>

              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 group-hover:text-cyan-800">
                Open Course <FaArrowRight />
              </p>
            </Link>
          ))}
        </div>
      </section>
    </StudentLayout>
  );
}
