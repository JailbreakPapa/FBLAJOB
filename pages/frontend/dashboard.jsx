import AppliedJobDataTable from '@/components/AppliedJobDataTable';
import NavBar from '@/components/NavBar';
import SavedJobDataTable from '@/components/SavedJobDataTable';
import { get_my_applied_job } from '@/Services/job';
import { get_book_mark_job } from '@/Services/job/bookmark';
import { setAppliedJob, setBookMark } from '@/Utils/AppliedJobSlice';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { BsFillBookmarkStarFill } from 'react-icons/bs';
import { GiSuitcase } from 'react-icons/gi';
import { InfinitySpin } from 'react-loader-spinner';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [showTable, setShowTable] = useState('appliedJobs');
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const dispatch = useDispatch();

  const activeUser = useSelector((state) => state?.User?.userData);
  const id = activeUser?._id;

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

  const cardVariants = {
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  };

  return (
    <>
      {loading ? (
        <div className="flex flex-col items-center justify-center w-full h-screen bg-gray-100">
          <InfinitySpin width="200" color="#4f46e5" />
          <p className="mt-4 text-sm text-gray-600 uppercase">Loading Resources, Hold Tight...</p>
        </div>
      ) : (
        <>
          <NavBar />
          <div className="flex flex-col items-center justify-start w-full h-screen pt-20">
            <div className="flex flex-wrap items-center justify-center w-full px-6 py-4 bg-gray-100">
              {/* Applied Jobs */}
              <motion.div
                variants={cardVariants}
                whileHover="hover"
                onClick={() => setShowTable('appliedJobs')}
                className={`cursor-pointer border-b-2 px-4 w-60 h-32 rounded-lg mx-3 my-2 bg-white shadow-md flex items-center justify-center ${
                  showTable === 'appliedJobs' ? 'border-indigo-600' : 'border-transparent'
                }`}
              >
                <GiSuitcase className="w-12 h-12 text-indigo-600 bg-indigo-100 rounded-full" />
                <div className="flex flex-col items-start ml-4">
                  <p className="text-lg font-semibold text-gray-800">Total Applied</p>
                  <p className="text-xl font-bold text-gray-900">50+</p>
                </div>
              </motion.div>

              {/* Saved Jobs */}
              <motion.div
                variants={cardVariants}
                whileHover="hover"
                onClick={() => setShowTable('savedJobs')}
                className={`cursor-pointer border-b-2 px-4 w-60 h-32 rounded-lg mx-3 my-2 bg-white shadow-md flex items-center justify-center ${
                  showTable === 'savedJobs' ? 'border-teal-600' : 'border-transparent'
                }`}
              >
                <BsFillBookmarkStarFill className="w-12 h-12 text-teal-600 bg-teal-100 rounded-full" />
                <div className="flex flex-col items-start ml-4">
                  <p className="text-lg font-semibold text-gray-800">Saved Jobs</p>
                  <p className="text-xl font-bold text-gray-900">50+</p>
                </div>
              </motion.div>
            </div>

            <div className="w-full h-full px-6 py-4 bg-white rounded-t-lg shadow-md">
              {showTable === 'savedJobs' ? <SavedJobDataTable /> : <AppliedJobDataTable />}
            </div>
          </div>
        </>
      )}
    </>
  );
}
