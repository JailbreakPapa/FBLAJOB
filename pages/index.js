import Intro from '@/components/Intro'

import SiteFooter from '@/components/site-footer'
import NavBar from '@/components/NavBar'
import Head from 'next/head'
import { useDispatch } from 'react-redux'
import { setUserToken, setUserData } from '@/Utils/UserSlice'
import { useEffect } from 'react'
import Cookies from 'js-cookie'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import { get_job } from '@/Services/job'
import { setJobData } from '@/Utils/JobSlice'
import { InfinitySpin } from 'react-loader-spinner'
import { Analytics } from "@vercel/analytics/react"




export default function Home() {
  const dispatch = useDispatch();
  const token = Cookies.get('token');


  const { data, error, isLoading } = useSWR('/getAllJobs', get_job)

  useEffect(() => {
    if (data) dispatch(setJobData(data?.data))
  }, [data, dispatch])


  useEffect(() => {
    if (token) {
      dispatch(setUserToken(token))
    }
    else {
      localStorage.removeItem('user')
      dispatch(setUserData(null))
    }
  }, [token, dispatch])

  return (
    <>
      <Analytics/>
      <Head>
        <title>Bear Essentials</title>
        <meta name="description" content="Helping Students Find The Right Jobs." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/bear_ness_logo.png" />
        <meta name="description" content="Search and apply for Internships near Cambridge High School. Explore opportunities from top companies and make your career dreams come true." />
        <meta name="keywords" content="CHS, cambridge, cambridge high school, job portal, job search, career opportunities, employment, job listings, job openings, job vacancies, job postings, hiring, recruitment" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://bearnecessities.help" />
        <meta name="author" content="Mikael K. Aboagye" />
        <meta property="og:title" content="Find Your Dream Internship | Bear Necessities Portal" />
        <meta name="twitter:title" content="Find Your Dream Internship  | Bear Necessities Portal" />
        <meta name="language" content="en-US" />
      </Head>

      {
        isLoading ? (
          <div className='flex flex-col items-center justify-center w-full h-screen bg-gray'>
            <InfinitySpin width='200' color="#4f46e5" />
            <p className='text-xs uppercase'>Putting the bears in Hibernation...</p>
          </div>
        ) : (
          <>
            <NavBar />
            <div className="w-full h-screen text-black bg-gray-200">
              <Intro />
              
              <SiteFooter />
            </div>
          </>
        )
      }
    </>
  )
}
