import { Link } from "react-router-dom";

function JobCard({ title, info, salary }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border-t-4 border-violet-600 bg-violet-50 p-5">
      <h2 className="text-lg font-bold text-gray-800">{title}</h2>
      <p className="text-gray-500">{info}</p>
      <p className="font-semibold text-pink-600">{salary}</p>
      <Link to="/update-job" className="mt-2 rounded-lg bg-violet-700 p-2 text-center font-semibold text-white hover:bg-violet-800">
        Update
      </Link>
    </div>
  );
}

export default function AllJobs() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-violet-700 via-pink-600 to-amber-500 p-4">
      <div className="w-full max-w-3xl rounded-2xl bg-white p-7 text-left shadow-2xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-violet-700">All Jobs Offer</h1>
        <div className="grid gap-4 md:grid-cols-3">
          <JobCard title="Frontend Developer" info="Tech Solutions, Peshawar" salary="Rs. 60,000" />
          <JobCard title="Graphic Designer" info="Creative Studio, Lahore" salary="Rs. 45,000" />
          <JobCard title="Web Intern" info="Soft House, Islamabad" salary="Rs. 20,000" />
        </div>
      </div>
    </div>
  );
}