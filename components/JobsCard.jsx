import React from 'react'
import Image from 'next/image'
import { BsDot } from 'react-icons/bs'
import { AiOutlineArrowRight } from 'react-icons/ai'
import { useRouter } from 'next/router'

// Fallback avatar image (create this or use a different default)
import FallbackAvatar from '@/public/avatar_fall.png'

export default function JobsCard({ job, posted }) {
    const router = useRouter();
    
    // Handle avatar source
    const avatarSrc = job?.user?.avatar 
        ? job.user.avatar 
        : "https://xsgames.co/randomusers/avatar.php?g=male"

    return (
        <div className="flex flex-col justify-between h-full p-6 transition-all duration-300 bg-white border rounded-lg hover:shadow-xl hover:border-indigo-100">
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-shrink-0 w-16 h-16">
                    <Image 
                        src={avatarSrc}
                        alt={`${job?.user?.name || 'User'} avatar`}
                        fill
                        className="object-cover rounded-full"
                        onError={(e) => {
                            e.target.src = FallbackAvatar.src
                        }}
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkqAcAAIUAgUW0RjgAAAAASUVORK5CYII="
                    />
                </div>
                <div>
                    <h1 className="text-xl font-semibold text-gray-900">
                        {job?.user?.name || 'Anonymous User'}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        {job?.company || 'Unknown Company'}
                    </p>
                </div>
            </div>

            {/* Details Section */}
            <div className="mb-6 space-y-4">
                <div className="flex items-center text-gray-700">
                    <BsDot className="flex-shrink-0 w-6 h-6 text-indigo-600" />
                    <span className="text-sm font-medium">Salary:</span>
                    <span className="ml-2 font-semibold text-gray-900">
                        ${job?.salary}/month
                    </span>
                </div>
                
                <div className="flex items-center text-gray-700">
                    <BsDot className="flex-shrink-0 w-6 h-6 text-indigo-600" />
                    <span className="text-sm font-medium">Deadline:</span>
                    <span className="ml-2 font-semibold text-gray-900">
                        {new Date(`${job?.job_deadline}`).toLocaleDateString('en-US')}
                    </span>
                </div>
            </div>

            {/* Footer Section */}
            <div className="flex flex-col items-start justify-between gap-4 pt-4 border-t sm:flex-row sm:items-center">
                <div className="inline-flex items-center px-3 py-1 text-sm font-medium text-indigo-800 bg-indigo-100 rounded-full">
                    {job?.title}
                </div>
                
                <button
                    onClick={() => router.push(
                        posted 
                            ? `/frontend/detailPostedJob/${job?._id}`
                            : `/frontend/jobDetails/${job?._id}`
                    )}
                    className="flex items-center justify-center w-full gap-2 px-4 py-2 text-sm font-semibold text-indigo-600 transition-colors duration-200 border border-indigo-600 rounded-md sm:w-auto hover:text-white hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    aria-label={posted ? "View applications" : "View job details"}
                >
                    {posted ? "View Applications" : "View Details"}
                    <AiOutlineArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    )
}