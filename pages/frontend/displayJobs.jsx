import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import NavBar from '@/components/NavBar';
import JobsCard from '@/components/JobsCard';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import { useDispatch} from 'react-redux';
import { get_my_applied_job } from '@/Services/job';
import { get_book_mark_job } from '@/Services/job/bookmark';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 120 }
  }
};

const titleVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 120 }
  }
};

export default function DisplayJobs() {
  const activeUser = useSelector((state) => state?.User?.userData);
  const id = activeUser?._id;
  const JobData = useSelector((state) => state?.Job?.JobData) || [];
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!id || !Cookies.get('token')) {
      router.push('/auth/login');
    }
  }, [activeUser, id, Cookies]);

  useEffect(() => {
    fetchAppliedJobs();
  }, []);

  const fetchAppliedJobs = async () => {
    const res = await get_my_applied_job(id);
    const get_bookmarks = await get_book_mark_job(id);
    if (res.success || get_bookmarks.success) {
      dispatch(setAppliedJob(res?.data));
      dispatch(setBookMark(get_bookmarks?.data));
      setLoading(false);
    } else {
      router.push('/auth/login');
    }
  };
  return (
    <>
      <NavBar />
      <motion.main
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center px-4 py-16 md:px-8"
      >
        <motion.header
          variants={titleVariants}
          className="mb-12 text-center"
        >
          <motion.h1 className="text-4xl font-bold tracking-tight text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
            Career Opportunities
          </motion.h1>
          <motion.p className="mt-4 text-lg text-gray-600">
            Discover your next challenge
          </motion.p>
        </motion.header>

        <motion.section
          variants={containerVariants}
          className="grid w-full grid-cols-1 gap-8 px-4 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {Array.isArray(JobData) && JobData.length > 0 ? (
              JobData.map((job) => (
                <motion.div
                  key={job?._id}
                  variants={cardVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="h-full transition-shadow duration-200 hover:shadow-xl"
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
                <p className="text-xl font-medium text-gray-500">
                  No positions currently available. Stay tuned!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="absolute top-0 bg-purple-100 rounded-full left-1/3 w-72 h-72 mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
          <div className="absolute top-0 bg-blue-100 rounded-full right-1/3 w-72 h-72 mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
        </motion.div>
      </motion.main>
    </>
  );
}