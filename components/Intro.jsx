import React, { useState } from 'react';
import { BiSearchAlt } from 'react-icons/bi';
import Image from 'next/image';
import { BsFillBookmarkFill } from 'react-icons/bs';
import { useSelector } from 'react-redux';
import JobsCard from './JobsCard';
import Card from '@/components/cookies';
import ChatPopup
  from './chat/ursa-chatbox';
  import StudentDemo from '@/components/ui/student-showcase';
export default function Intro() {
  const [search, setSearch] = useState('');
  const jobData = useSelector(state => state.Job.JobData);
  const [filterJobs, setFilteredJobs] = useState([]);
  const [doneSearch, setDoneSearch] = useState(false);

  const [showVideo, setShowVideo] = useState(false);
  const [blurBackground, setBlurBackground] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const filteredJobs = jobData?.filter((job) => {
      let x = job?.job_category;
      return x?.toUpperCase() === search?.toUpperCase().trim();
    });
    setFilteredJobs(filteredJobs);
    setDoneSearch(true);
  };

  const handleLogoClick = () => {
    setShowVideo(true);
    setBlurBackground(true);
  };

  const closeVideo = () => {
    setShowVideo(false);
    setBlurBackground(false);
  };

  return (
    <>
      <Card />
      <ChatPopup />
      {/* Image for smaller screens */}
      <div className="flex items-center justify-center w-full p-4 sm:hidden">
        <Image
          width={500}
          height={400}
          src="/bear_ness_hero.png"
          alt="Bear Ness Logo"
          className="rounded-md"
        />
      </div>

      <div className={`flex flex-wrap items-center justify-center w-full h-full py-24 lg:justify-start ${blurBackground ? 'backdrop-blur-sm' : ''}`}>
        <div className="flex flex-col items-center justify-center w-full h-full px-4 my-2 lg:w-3/6 sm:p-2 md:items-start md:justify-start md:p-20">
          <h1 className="mb-4 text-2xl font-extrabold text-black md:text-6xl sm:text-2xl">
            Helping Students Find<span className="text-indigo-600"> Their Dream Jobs.</span>
          </h1>
          <p className="mb-20 text-xs text-gray-400 md:text-lg sm:text-sm">
            Connect with over 100 of company&apos;s Around the School!
          </p>
          <div className="flex flex-col items-center justify-center w-full py-4 mb-6 bg-white md:px-4 sm:flex-row">
            <BiSearchAlt className="hidden mx-2 text-2xl text-indigo-600 sm:flex" />
            <input
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search Jobs with Job categories like marketing ..."
              className="w-3/4 h-full px-2 py-3 text-base bg-gray-200 outline-none xs:w-full"
            />
            <button
              onClick={handleSearch}
              className="px-3 py-2 mx-4 my-2 text-base font-semibold tracking-widest text-white uppercase transition-all duration-700 bg-indigo-600 border border-indigo-600 rounded sm:my-0 hover:bg-transparent hover:text-indigo-600"
            >
              Search
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-start w-full px-2 py-2">
            <div className="flex items-center justify-center">
              <BsFillBookmarkFill className="mx-2 text-xl text-indigo-600" />
              <h1 className="text-lg font-semibold">Suggestions :</h1>
            </div>
            <div className="flex flex-wrap items-center justify-center px-4">
              <p className="px-2 text-gray-600">Software</p>
              <p className="px-2 text-gray-600">Marketing</p>
              <p className="px-2 text-gray-600">UI/UX Design</p>
            </div>
          </div>
        </div>

        {/* Image for larger screens */}
        <div className="relative flex-col items-center justify-center hidden w-3/6 h-full p-20 my-2 bg-gray-200 lg:flex">
          <div className="relative group">
            <Image
              width={700}
              height={500}
              src="/bear_ness_hero.png"
              alt="Bear Ness Logo"
              className="cursor-pointer"
              onClick={handleLogoClick}
            />
            <div className="absolute p-2 text-xs text-white transition-opacity duration-300 transform -translate-x-1/2 bg-black rounded opacity-0 left-1/2 bottom-16 group-hover:opacity-100">
              See where you could go!
            </div>
          </div>
        </div>

        {showVideo && (
          <div className="absolute bottom-0 left-0 z-50 flex items-center justify-center w-full h-full bg-black bg-opacity-75">
            <div className="relative w-11/12 max-w-4xl p-4 bg-white shadow-lg rounded-3xl">
              <button
                className="absolute px-3 py-1 text-white bg-black rounded-full top-4 right-4"
                onClick={closeVideo}
              >
                Close
              </button>
              <iframe
                src="https://www.youtube.com/embed/pg0iNuiIzfA?autoplay=1"
                title="Hero Video"
                className="w-full h-[calc(100vh-200px)] rounded-2xl"
                frameBorder="0"
                allow="autoplay; fullscreen"
              />
            </div>
          </div>
        )}
      </div>
      <StudentDemo />
      <div className="flex flex-col items-center justify-center px-4 my-2 lg:w-3/6 sm:p-2 md:items-start md:justify-start md:p-20">
          <h1 className="mb-4 text-2xl font-extrabold text-black md:text-6xl sm:text-2xl">
            Cub for now, Bear for life.
          </h1>
        </div>
      {doneSearch && (
        <div className="flex flex-wrap items-center justify-center w-full px-2 py-2">
          {Array.isArray(filterJobs) && filterJobs.length > 0 ? (
            filterJobs.map((job) => <JobsCard job={job} key={job?._id} />)
          ) : (
            <p className="text-sm font-semibold text-center text-red-500">
              Sorry, No Jobs are available right now.
            </p>
          )}
        </div>
      )}
    </>
  );
}
