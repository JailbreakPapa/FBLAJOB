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
import 'react-toastify/dist/ReactToastify.css';
import { InfinitySpin } from 'react-loader-spinner'
import useSWR from 'swr'
import { book_mark_job } from '@/Services/job/bookmark'



export default function JobDetails() {
    const router = useRouter()
    const dispatch = useDispatch();
    const { id } = router.query
    const JobData = useSelector(state => state?.Job?.JobData)
    const machingData = useSelector(state => state?.Job?.matchingData)
    const user = useSelector(state => state?.User?.userData)
    const [JobDetails, setJobDetails] = useState(null);


    const { data, error , isLoading } = useSWR(`/get-specified-job`, () => get_specified_job(id));


    useEffect(() => {
        if(data) setJobDetails(data?.data)
    }, [data])


    if(error) toast.error(error)


    useEffect(() => {
        if (JobDetails) {
            const filteredJobData = JobData?.filter((job) => job.job_category === JobDetails?.job_category)
            const filteredJobData2 = filteredJobData?.filter((job) => job._id !== JobDetails?._id)
            dispatch(setMatchingJobDat(filteredJobData2))
        }
    }, [JobDetails, JobData, dispatch])


    const handleApply = () => {
        if (!user) return toast.error('Please Login First');
        router.push(`/frontend/applyJob/${id}`)
    }


    const handleBookMark = async () =>  {

        if (!user) return toast.error('Please Login First');

        const data = {user : user?._id , job : JobDetails?._id}
        const res = await book_mark_job(data);
        if(res.success) {
           return toast.success(res.message)
        }
        else {
            return toast.error(res.message)
        }

    }

    return (
        <>
            {
                isLoading ? (
                    <div className='flex flex-col items-center justify-center w-full h-screen bg-gray'>
                        <InfinitySpin width='200' color="#4f46e5" />
                        <p className='text-xs uppercase'>Loading Resources Hold Tight...</p>
                    </div>
                ) : (
                    <>
                        <ToastContainer />
                        <NavBar />
                        <div className='flex flex-col items-center justify-center w-full px-2 py-20 md:px-8 '>
                            <div className='flex flex-col items-center justify-center w-full h-40 font-bold text-indigo-600 bg-gray-50'>
                                <h1 className='text-3xl'>Job Details</h1>
                            </div>
                            <div className='flex items-center justify-center w-full py-10'>
                                <div className='flex flex-col items-start justify-center w-full px-8 md:px-20 md:flex-row md:justify-between'>
                                    <div className='flex items-center justify-center mb-1'>
                                        <Image src={"https://xsgames.co/randomusers/avatar.php?g=male"} alt="no-image" className='mb-2 rounded-full' width={100} height={100} />
                                        <div className='flex flex-col items-start justify-center px-4 mx-2'>
                                            <p className='mb-1 text-base font-semibold' >{JobDetails?.title} </p>
                                            <p className='mb-1 text-sm text-gray-800 '>{JobDetails?.company}</p>
                                        </div>

                                    </div>
                                    <div className='flex flex-col items-start justify-center px-2 mb-1 md:px-4 md:mx-2'>
                                        <div className='flex items-center justify-center mb-1'>
                                            <FaUserAstronaut className='text-xs font-semibold text-indigo-600' />
                                            <p className='mx-1 text-base font-semibold'>Job Poster </p>
                                            <p className='mx-1 text-sm text-gray-800 '>{JobDetails?.user?.name}</p>
                                        </div>
                                        <div className='flex items-center justify-center mb-1'>
                                            <MdEmail className='text-xs font-semibold text-indigo-600' />
                                            <p className='mx-1 text-base font-semibold'>Email </p>
                                            <p className='mx-1 text-sm text-gray-800 '>{JobDetails?.user?.email}</p>
                                        </div>
                                    </div>
                                    <div className='flex flex-col items-start justify-center px-2 mb-1 md:px-4 md:mx-2'>
                                        <div className='flex items-center justify-center mb-1'>
                                            <GoLocation className='text-xs font-semibold text-indigo-600' />
                                            <p className='mx-1 text-base font-semibold'>Location </p>
                                            <p className='mx-1 text-sm text-gray-800 '>United States</p>
                                        </div>
                                        <div className='flex items-center justify-center mb-1'>
                                            <MdCategory className='text-xs font-semibold text-indigo-600' />
                                            <p className='mx-1 text-base font-semibold'>Category </p>
                                            <p className='mx-1 text-sm text-gray-800 '>{JobDetails?.job_category}</p>
                                        </div>
                                    </div>
                                    <div className='flex flex-col items-start justify-center px-2 mb-1 md:px-4 md:mx-2'>
                                        <div className='flex items-center justify-center mb-1'>
                                            <BsBriefcaseFill className='text-xs font-semibold text-indigo-600' />
                                            <p className='mx-1 text-base font-semibold'>Job Type </p>
                                            <p className='mx-1 text-sm text-gray-800'>{JobDetails?.job_type}</p>
                                        </div>
                                        <div className='flex items-center justify-center mb-1'>
                                            <AiOutlineDollarCircle className='text-xs font-semibold text-indigo-600' />
                                            <p className='mx-1 text-base font-semibold'>Salary </p>
                                            <p className='mx-1 text-sm text-gray-800 '>$ {JobDetails?.salary} </p>
                                        </div>
                                    </div>
                                    <div className='flex items-center justify-center'>
                                        {
                                            JobDetails?.user?.email === user?.email ? (
                                                <p className='text-xs text-red-500'>unable Apply to your Own jobs</p>
                                            ) : (
                                                <div className='flex items-center justify-center '>
                                                    <BsFillBookmarkCheckFill onClick={handleBookMark} className='mx-2 text-4xl text-indigo-600 cursor-pointer'/>
                                                    <button onClick={handleApply} className='px-3 py-2 mt-2 text-base tracking-widest text-white uppercase transition-all duration-700 bg-indigo-500 rounded md:px-6 md:py-3 md:mt-0 hover:bg-indigo-900 '>Apply Position</button>
                                                </div>
                                            )
                                        }
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col items-center justify-start w-full py-2 md:px-4 md:items-start md:flex-row md:justify-center'>
                                <div className='flex flex-col items-center content-start justify-center w-full py-8 md:w-8/12 md:px-4 '>
                                    <h1 className='py-2 mb-4 text-xl font-semibold text-center uppercase border-b-2 border-indigo-600 lg:text-2xl'>Job Description</h1>
                                    <p className='px-4'>{JobDetails?.description}</p>
                                </div>
                                <div className='w-full px-4 py-8 md:w-4/12 md:px-10'>
                                    <h1 className='mb-2 text-2xl font-semibold '>Job Summary</h1>
                                    <div className='flex items-center justify-start mb-3'>
                                        <RiUserSearchFill className='text-base font-semibold text-indigo-600' />
                                        <p className='mx-1 text-base font-semibold'>Total Vacancies </p>
                                        <p className='mx-1 text-sm text-gray-800 '>{JobDetails?.job_vacancy}</p>
                                    </div>
                                    <div className='flex items-center justify-start mb-3'>
                                        <RiUserSearchFill className='text-base font-semibold text-indigo-600' />
                                        <p className='mx-1 text-base font-semibold'>Distance </p>
                                        <p className='mx-1 text-sm text-gray-800 '>{JobDetails?.distance}</p>
                                    </div>
                                    <div className='flex items-center justify-start mb-3'>
                                        <BsFillCalendar2DateFill className='text-base font-semibold text-indigo-600' />
                                        <p className='mx-1 text-base font-semibold'>Dead Line</p>
                                        <p className='mx-1 text-sm text-gray-800 '>{new Date(`${JobDetails?.job_deadline}`).toLocaleDateString('en-GB')}</p>
                                    </div>
                                    <div className='flex items-center justify-start mb-3'>
                                        <HiOutlineStar className='text-base font-semibold text-indigo-600' />
                                        <p className='mx-1 text-base font-semibold'>Experience Required</p>
                                        <p className='mx-1 text-sm text-gray-800 '>{JobDetails?.job_experience}</p>
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col w-full px-2 mb-2 md:px-8'>
                                <h1 className='text-xl font-semibold lg:text-2xl '>Related Jobs</h1>
                                <div className='flex flex-wrap items-center justify-center px-2 md:px-8 md:mx-4'>
                                    {/* card */}

                                    {
                                        machingData?.length === 0 ? (
                                            <>
                                                <div className='flex flex-col items-center justify-start w-full px-6 py-3 mx-4 my-2 rounded md:w-96 md:items-start md:justify-center bg-gray-50'>
                                                    <p  className='text-xs font-semibold text-red-600 uppercase'>No Other similar Jobs Available ...</p>
                                                </div>

                                            </> 
                                        ) : (
                                        machingData?.map((item) => {
                                            return (
                                                <div key={item?._id} className='flex flex-col items-center justify-start w-full px-6 py-3 mx-4 my-2 rounded md:w-96 md:items-start md:justify-center bg-gray-50'>
                                                    <div className='flex flex-col items-center justify-start px-4 py-2 mb-4 md:flex-row '>
                                                        <Image width={70} height={70} className="flex mb-4 rounded-full md:mb-0" src={"https://xsgames.co/randomusers/avatar.php?g=male"} alt="no image" />
                                                        <div className='flex flex-col w-full px-2 mx-2'>
                                                            <h1 className='text-base font-semibold text-center md:text-left md:text-2xl'>{item?.title}</h1>
                                                            <p className='text-xs text-center text-gray-800 md:text-left sm:text-sm md:text-base'>{item?.company}</p>
                                                        </div>
                                                    </div>
                                                    <div className='flex flex-col items-start justify-center px-1 py-6 md:px-4'>
                                                        <div className='flex items-center justify-start px-1 mb-2 md:px-4'>
                                                            <BsBriefcaseFill className='text-base font-semibold text-indigo-600' />
                                                            <p className='mx-1 text-xs font-semibold md:text-base'>Job Type </p>
                                                            <p className='mx-1 text-sm text-gray-800'>{item?.job_type}</p>
                                                        </div>
                                                        <div className='flex items-center justify-center px-1 mb-2 md:px-4'>
                                                            <AiOutlineDollarCircle className='text-base font-semibold text-indigo-600' />
                                                            <p className='mx-1 text-xs font-semibold md:text-base'>Salary </p>
                                                            <p className='mx-1 text-sm text-gray-800 '>{item?.salary}</p>
                                                        </div>
                                                        <div className='flex items-center justify-center px-1 mb-2 md:px-4'>
                                                            <RiUserSearchFill className='text-base font-semibold text-indigo-600' />
                                                            <p className='mx-1 text-xs font-semibold md:text-base'>Total Vacancies </p>
                                                            <p className='mx-1 text-sm text-gray-800 '>{item?.job_vacancy}</p>
                                                        </div>
                                                        <div className='flex items-center justify-center px-1 mb-2 md:px-4'>
                                                            <BsFillCalendar2DateFill className='text-base font-semibold text-indigo-600' />
                                                            <p className='mx-1 text-xs font-semibold md:text-base'>Dead Line</p>
                                                            <p className='mx-1 text-xs text-gray-800 '>{new Date(`${item?.job_deadline}`).toLocaleDateString('en-GB')}</p>
                                                        </div>
                                                    </div>
                                                    <button onClick={() => router.push(`/frontend/jobDetails/${item?._id}`)} className='flex items-center justify-center px-4 py-2 my-2 font-semibold text-indigo-600 uppercase transition-all duration-700 border border-indigo-600 rounded hover:bg-indigo-600 hover:text-white'>View Detail<AiOutlineArrowRight className='mx-2 text-xl' /></button>
                                                </div>
                                            )
                                        })
                                        )
                                    }

                                    {/* card */}
                                </div>
                            </div>
                        </div>
                    </>
                )
            }

        </>
    )
}
