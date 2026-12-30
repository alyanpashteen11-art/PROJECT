import { Link } from "react-router-dom";

const label = "flex flex-col gap-1 text-sm font-semibold text-gray-700";
const field =
  "w-full rounded-lg border-2 border-violet-100 bg-violet-50 p-3 text-base font-normal text-gray-800 outline-none focus:border-pink-500";

export default function UpdateJob() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-violet-700 via-pink-600 to-amber-500 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white text-left shadow-2xl">
        <div className="bg-violet-700 p-6 text-center">
          <h1 className="text-3xl font-bold text-white">Update Job</h1>
          <p className="mt-1 text-violet-100">Edit the job details below</p>
        </div>

        <div className="flex flex-col gap-4 p-7">
          <label className={label}>
            Job title
            <input className={field} defaultValue="Frontend Developer" />
          </label>
          <label className={label}>
            Company name
            <input className={field} defaultValue="Tech Solutions" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Location
              <input className={field} defaultValue="Peshawar" />
            </label>
            <label className={label}>
              Salary
              <input className={field} defaultValue="Rs. 60,000" />
            </label>
          </div>

          <label className={label}>
            Job type
            <select className={field}>
              <option>Full time</option>
              <option>Part time</option>
              <option>Remote</option>
            </select>
          </label>
          <label className={label}>
            Description
            <textarea className={field} rows="3" defaultValue="Build beautiful and responsive web pages." />
          </label>

          <button className="rounded-lg bg-violet-700 p-3 font-semibold text-white hover:bg-violet-800">
            Save Changes
          </button>
          <Link to="/all-jobs" className="rounded-lg bg-pink-600 p-3 text-center font-semibold text-white hover:bg-pink-700">
            Back to All Jobs
          </Link>
        </div>
      </div>
    </div>
  );
}