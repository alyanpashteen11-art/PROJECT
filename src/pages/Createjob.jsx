import { Link } from "react-router-dom";

const field =
  "w-full rounded-lg border border-violet-200 bg-violet-50 p-3 text-gray-800 outline-none focus:border-pink-500";

export default function CreateJob() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-violet-700 via-pink-600 to-amber-500 p-4">
      <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl bg-white p-7 text-left shadow-2xl">
        <h1 className="text-center text-3xl font-bold text-violet-700">Create a Job</h1>

        <input className={field} placeholder="Job title" />
        <input className={field} placeholder="Company name" />
        <input className={field} placeholder="Location" />
        <input className={field} placeholder="Salary" />
        <textarea className={field} rows="4" placeholder="Job description" />

        <button className="rounded-lg bg-violet-700 p-3 font-semibold text-white hover:bg-violet-800">
          Create Job
        </button>
        <Link
          to="/all-jobs"
          className="rounded-lg bg-pink-600 p-3 text-center font-semibold text-white hover:bg-pink-700"
        >
          Go to All Jobs
        </Link>
      </div>
    </div>
  );
}