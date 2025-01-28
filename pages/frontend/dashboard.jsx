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
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('appliedJobs');
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const dispatch = useDispatch();

  const { userData: activeUser } = useSelector((state) => state.User);
  const { appliedJobs, bookmarks } = useSelector((state) => ({
    appliedJobs: state.AppliedJob?.appliedJobs || [],
    bookmarks: state.AppliedJob?.bookmarks || [],
  }));
  
  const id = activeUser?._id;

  useEffect(() => {
    if (!id || !Cookies.get('token')) {
      router.push('/auth/login');
    }
  }, [activeUser, id, router]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [res, bookmarksRes] = await Promise.all([
          get_my_applied_job(id),
          get_book_mark_job(id),
        ]);
        
        if (res?.success) dispatch(setAppliedJob(res.data));
        if (bookmarksRes?.success) dispatch(setBookMark(bookmarksRes.data));
      } catch (error) {
        console.error('Fetch error:', error);
        router.push('/auth/login');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [dispatch, id, router]);

  const stats = [
    {
      id: 'appliedJobs',
      title: 'Applied Jobs',
      count: appliedJobs.length,
      icon: <GiSuitcase className="w-6 h-6" />,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      id: 'savedJobs',
      title: 'Saved Jobs',
      count: bookmarks.length,
      icon: <BsFillBookmarkStarFill className="w-6 h-6" />,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <InfinitySpin width="200" color="#4f46e5" />
        <p className="mt-4 text-sm font-medium text-gray-500 animate-pulse">
          Preparing your dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <main className="px-4 pt-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
            {stats.map((stat) => (
              <motion.button
                key={stat.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(stat.id)}
                className={`p-6 text-left transition-all rounded-xl shadow-sm hover:shadow-md ${
                  activeTab === stat.id ? 'ring-2 ring-indigo-500' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div className="flex-1 ml-4">
                    <h3 className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </h3>
                    <p className="mt-2 text-3xl font-semibold text-gray-900">
                      {stat.count}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode='wait'>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-6 bg-white shadow-sm rounded-xl"
            >
              {activeTab === 'savedJobs' ? (
                <SavedJobDataTable />
              ) : (
                <AppliedJobDataTable />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}