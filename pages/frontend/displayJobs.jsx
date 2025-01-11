import React from 'react';
import { useSelector } from 'react-redux';
import NavBar from '@/components/NavBar';
import JobsCard from '@/components/JobsCard';

export default function DisplayJobs() {
  const JobData = useSelector((state) => state?.Job?.JobData) || [];

  return (
    <>
      <NavBar />
      <main className="flex flex-col items-center px-4 py-16 md:px-8">
        <header className="mb-8">
          <h1 className="pb-2 text-3xl font-bold tracking-wide text-gray-800 border-b-4 border-indigo-500">
            Available Jobs
          </h1>
        </header>
        <section className="flex flex-wrap justify-center w-full gap-6">
          {Array.isArray(JobData) && JobData.length > 0 ? (
            JobData.map((job) => <JobsCard job={job} key={job?._id} />)
          ) : (
            <p className="text-lg italic text-gray-500">
              No jobs available at the moment. Please check back later!
            </p>
          )}
        </section>
      </main>
    </>
  );
}
