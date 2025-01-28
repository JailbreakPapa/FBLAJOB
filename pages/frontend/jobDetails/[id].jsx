import NavBar from '@/components/NavBar'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { GoLocation } from 'react-icons/go'
import { MdCategory, MdEmail } from 'react-icons/md'
import { BsBriefcaseFill, BsFillBookmarkCheckFill } from 'react-icons/bs'
import { AiOutlineArrowRight, AiOutlineDollarCircle } from 'react-icons/ai'
import { RiUserSearchFill } from 'react-icons/ri'
import { BsFillCalendar2DateFill } from 'react-icons/bs'
import { HiOutlineStar } from 'react-icons/hi'
import { FaUserAstronaut } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { setMatchingJobDat } from '@/Utils/JobSlice'
import { get_specified_job } from '@/Services/job'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { InfinitySpin } from 'react-loader-spinner'
import useSWR from 'swr'
import { book_mark_job } from '@/Services/job/bookmark'

export default function JobDetails() {
  const router = useRouter()
  const dispatch = useDispatch()
  const { id } = router.query
  const JobData = useSelector(state => state?.Job?.JobData)
  const machingData = useSelector(state => state?.Job?.matchingData)
  const user = useSelector(state => state?.User?.userData)
  const [JobDetails, setJobDetails] = useState(null)

  const { data, error, isLoading } = useSWR("/get-specified-job", () => get_specified_job(id));

  useEffect(() => {
    if (data) setJobDetails(data?.data)
  }, [data])

  useEffect(() => {
    if (JobDetails) {
      const filteredJobData = JobData?.filter(job => 
        job.job_category === JobDetails?.job_category && 
        job._id !== JobDetails?._id
      )
      dispatch(setMatchingJobDat(filteredJobData || []))
    }
  }, [JobDetails, JobData, dispatch])

  const handleApply = () => {
    if (!user) return toast.error('Please Login First')
    router.push(`/frontend/applyJob/${id}`)
  }

  const handleBookMark = async () => {
    if (!user) return toast.error('Please Login First')
    const res = await book_mark_job({ 
      user: user?._id, 
      job: JobDetails?._id 
    })
    toast[res.success ? 'success' : 'error'](res.message)
  }

  if (error) toast.error(error.message)
  if (isLoading) return (
    <div className='flex flex-col items-center justify-center w-full h-screen bg-gray'>
      <InfinitySpin width='200' color="#4f46e5" />
      <p className='text-xs uppercase'>Loading Resources Hold Tight...</p>
    </div>
  )

  return (
    <>
      <ToastContainer />
      <NavBar />
      <div className='flex flex-col items-center w-full px-2 py-20 md:px-8'>
        <div className='w-full h-40 font-bold text-indigo-600 bg-gray-50 flex-center'>
          <h1 className='text-3xl'>Job Details</h1>
        </div>

        {/* Job Header */}
        <div className='w-full py-10 flex-center'>
          <div className='flex flex-col items-start w-full px-8 md:px-20 md:flex-row md:justify-between'>
            
            {/* Company Info */}
            <div className='flex items-center mb-1'>
              <Image 
                src={`https://xsgames.co/randomusers/avatar.php?g=male`}
                alt="company-avatar"
                className='mb-2 rounded-full'
                width={100}
                height={100}
              />
              <div className='px-4 mx-2'>
                <p className='mb-1 text-base font-semibold'>{JobDetails?.title}</p>
                <p className='mb-1 text-sm text-gray-800'>{JobDetails?.company}</p>
              </div>
            </div>

            {/* Job Meta */}
            <div className='flex flex-col px-2 mb-1 md:px-4 md:mx-2'>
              <div className='flex items-center mb-1'>
                <MdCategory className='text-indigo-600' />
                <p className='mx-1 font-semibold'>Category:</p>
                <p className='text-gray-800 capitalize'>{JobDetails?.job_category}</p>
              </div>
              <div className='flex items-center mb-1'>
                <BsBriefcaseFill className='text-indigo-600' />
                <p className='mx-1 font-semibold'>Type:</p>
                <p className='text-gray-800 capitalize'>{JobDetails?.job_type}</p>
              </div>
            </div>

            {/* Salary & Deadline */}
            <div className='flex flex-col px-2 mb-1 md:px-4 md:mx-2'>
              <div className='flex items-center mb-1'>
                <AiOutlineDollarCircle className='text-indigo-600' />
                <p className='mx-1 font-semibold'>Salary:</p>
                <p className='text-gray-800'>
                  ${JobDetails?.salary?.toLocaleString()}
                </p>
              </div>
              <div className='flex items-center mb-1'>
                <BsFillCalendar2DateFill className='text-indigo-600' />
                <p className='mx-1 font-semibold'>Deadline:</p>
                <p className='text-gray-800'>
                  {new Date(JobDetails?.job_deadline).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            {/* Apply Section */}
            <div className='flex items-center gap-4'>
              <BsFillBookmarkCheckFill 
                onClick={handleBookMark}
                className={`text-4xl cursor-pointer ${
                  JobDetails?.bookmarks?.includes(user?._id) 
                    ? 'text-indigo-900' 
                    : 'text-indigo-600'
                }`}
              />
              <button 
                onClick={handleApply}
                disabled={JobDetails?.user?._id === user?._id}
                className='px-6 py-3 text-white uppercase bg-indigo-500 rounded hover:bg-indigo-900 disabled:opacity-50'
              >
                {JobDetails?.user?._id === user?._id ? 'Your Listing' : 'Apply Now'}
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className='flex flex-col w-full py-2 md:px-4 md:flex-row md:justify-center'>
          
          {/* Job Description */}
          <div className='w-full py-8 md:w-8/12 md:px-4'>
            <h1 className='py-2 mb-4 text-xl font-semibold border-b-2 border-indigo-600 lg:text-2xl'>
              Position Details
            </h1>
            <div className='px-4 space-y-6'>
              <div dangerouslySetInnerHTML={{ __html: JobDetails?.description }} />
              
              <div className='mt-8'>
                <h2 className='text-lg font-semibold'>Requirements</h2>
                <ul className='pl-6 list-disc'>
                  <li>Experience: {JobDetails?.job_experience}</li>
                  <li>{JobDetails?.job_type} Position</li>
                  <li>Proficiency in {JobDetails?.job_category} domain</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Job Summary */}
          <div className='w-full px-4 py-8 md:w-4/12 md:px-10'>
            <h1 className='mb-6 text-2xl font-semibold'>Key Details</h1>
            <div className='space-y-6'>
              <div className='flex items-center'>
                <RiUserSearchFill className='text-indigo-600' />
                <p className='mx-2 font-semibold'>Vacancies:</p>
                <p>{JobDetails?.job_vacancy}</p>
              </div>
              <div className='flex items-center'>
                <HiOutlineStar className='text-indigo-600' />
                <p className='mx-2 font-semibold'>Experience:</p>
                <p className='capitalize'>{JobDetails?.job_experience}</p>
              </div>
              <div className='flex items-center'>
                <MdEmail className='text-indigo-600' />
                <p className='mx-2 font-semibold'>Contact Email:</p>
                <p>{JobDetails?.email}</p>
              </div>
              <div className='flex items-center'>
                <FaUserAstronaut className='text-indigo-600' />
                <p className='mx-2 font-semibold'>Posted By:</p>
                <p className='capitalize'>{JobDetails?.user?.name}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Jobs */}
        <div className='w-full px-2 mb-2 md:px-8'>
          <h1 className='text-xl font-semibold lg:text-2xl'>Related Opportunities</h1>
          <div className='flex flex-wrap justify-center px-2 md:px-8 md:mx-4'>
            {machingData?.length > 0 ? (
              machingData?.map(job => (
                <div key={job?._id} className='w-full px-6 py-3 mx-4 my-2 rounded bg-gray-50 md:w-96'>
                  <div className='flex items-center py-2'>
                    <Image 
                      src={`https://xsgames.co/randomusers/avatar.php?g=male`}
                      alt="company-avatar"
                      width={50}
                      height={50}
                      className='rounded-full'
                    />
                    <div className='ml-4'>
                      <h3 className='font-semibold'>{job?.title}</h3>
                      <p className='text-sm text-gray-600'>{job?.company}</p>
                    </div>
                  </div>
                  <div className='py-4 space-y-2'>
                    <div className='flex items-center'>
                      <BsBriefcaseFill className='text-indigo-600' />
                      <span className='ml-2 capitalize'>{job?.job_type}</span>
                    </div>
                    <div className='flex items-center'>
                      <AiOutlineDollarCircle className='text-indigo-600' />
                      <span className='ml-2'>${job?.salary?.toLocaleString()}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => router.push(`/frontend/jobDetails/${job?._id}`)}
                    className='flex items-center w-full py-2 font-semibold text-indigo-600 justify-evenly hover:bg-indigo-50'
                  >
                    View Details
                    <AiOutlineArrowRight className='ml-2' />
                  </button>
                </div>
              ))
            ) : (
              <div className='w-full px-6 py-3 mx-4 my-2 rounded bg-gray-50 md:w-96'>
                <p className='text-center text-gray-500'>No related jobs found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}