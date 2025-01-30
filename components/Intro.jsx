import { motion, AnimatePresence } from 'framer-motion'
import { BiSearchAlt } from 'react-icons/bi'
import Image from 'next/image'
import { BsFillBookmarkFill } from 'react-icons/bs'
import { useSelector } from 'react-redux'
import JobsCard from './JobsCard'
import React, { useEffect, useState } from 'react';
import Card from '@/components/cookies'
import ChatPopup from './chat/ursa-chatbox'
import StudentDemo from '@/components/ui/student-showcase'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const hoverVariants = {
  hover: { scale: 1.02, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' },
  tap: { scale: 0.98 }
}

export default function Intro() {
  const [search, setSearch] = useState('')
  const jobData = useSelector(state => state.Job.JobData)
  const [filterJobs, setFilteredJobs] = useState([])
  const [doneSearch, setDoneSearch] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    const filteredJobs = jobData?.filter((job) =>
      job?.job_category?.toUpperCase() === search?.toUpperCase().trim()
    )
    setFilteredJobs(filteredJobs)
    setDoneSearch(true)
  }

  return (
    <>
      <Card />
      <ChatPopup />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50"
      >
        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center w-full px-4 py-24 lg:flex-row">
          <motion.div
            variants={containerVariants}
            className="flex flex-col w-full px-4 space-y-8 lg:w-1/2 md:px-20"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold leading-tight text-transparent md:text-6xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text"
            >
              Helping Students Find<br />
              <span className="text-black">Their Dream Jobs</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg text-gray-600">
              Connect with 100+ companies around the school
            </motion.p>

            <motion.form
              variants={itemVariants}
              onSubmit={handleSearch}
              className="flex w-full gap-4 p-2 bg-white shadow-lg rounded-xl"
            >
              <div className="flex items-center flex-1 px-4 bg-gray-100 rounded-lg">
                <BiSearchAlt className="mr-2 text-xl text-indigo-600" />
                <input
                  onChange={(e) => setSearch(e.target.value)}
                  type="text"
                  placeholder="Search jobs by category..."
                  className="w-full py-3 placeholder-gray-400 bg-transparent outline-none"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 font-semibold text-white bg-indigo-600 rounded-lg whitespace-nowrap"
              >
                Search
              </motion.button>
            </motion.form>

            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <BsFillBookmarkFill className="text-xl text-indigo-600" />
              <div className="flex flex-wrap gap-3">
                {['Software', 'Marketing', 'UI/UX Design'].map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 text-sm text-indigo-600 bg-indigo-100 rounded-full cursor-pointer"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            variants={itemVariants}
            className="relative w-full lg:w-1/2 h-[500px] flex items-center justify-center"
          >
            <motion.div
              whileHover="hover"
              whileTap="tap"
              variants={hoverVariants}
              className="relative w-full h-full max-w-2xl cursor-pointer"
              onClick={() => setShowVideo(true)}
            >
              <Image
                fill
                src="/bear_ness_hero.png"
                alt="Career Path"
                className="object-contain"
              />
              <div className="absolute inset-0 flex items-center justify-center transition-opacity opacity-0 hover:opacity-100">
                <div className="p-4 rounded-full bg-black/50">
                  <span className="text-white">🧸 Play Video</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Video Modal */}
        <AnimatePresence>
          {showVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
              onClick={() => setShowVideo(false)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute z-10 p-2 transition-colors bg-transparent rounded-full shadow-lg top-4 right-4"
                  onClick={() => setShowVideo(false)}
                >
                  ✕
                </button>
                <div className="w-full aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/pg0iNuiIzfA?autoplay=1`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; fullscreen picture-in-picture"
                    allowFullScreen
                    title="Career Opportunities Video"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Search Results */}
        <AnimatePresence>
          {doneSearch && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-4 py-12 md:px-20"
            >
              <h2 className="mb-8 text-3xl font-bold">Search Results</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.isArray(filterJobs) && filterJobs.length > 0 ? (
                  filterJobs.map((job) => (
                    <motion.div
                      key={job?._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <JobsCard job={job} />
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-12 text-center col-span-full"
                  >
                    <p className="text-lg text-gray-500">
                      No jobs found. Try another search!
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <StudentDemo />

        <motion.div
          variants={itemVariants}
          className="px-4 py-20 text-center md:px-20"
        >
          <h2 className="text-4xl font-bold text-transparent md:text-6xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
            Cub for now,<br />
            <span className="text-black">Bear for life.</span>
          </h2>
        </motion.div>
      </motion.div>
    </>
  )
}