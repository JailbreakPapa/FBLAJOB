import { get_all_applications } from '@/Services/job';
import ApplicationsDataTable from '@/components/ApplicationsDataTable';
import NavBar from '@/components/NavBar';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { InfinitySpin } from 'react-loader-spinner';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import useSWR from 'swr';

export default function JobDetailsPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const { id } = router.query;
    const user = useSelector(state => state?.User?.userData);
    const userId = user?._id;

    const [application, setApplication] = useState([]);

    useEffect(() => {
        if (!userId || !Cookies.get('token')) {
            router.push('/auth/login');
        }
    }, [user, userId, Cookies]);

    const { data, error, isLoading } = useSWR(`/get-all-Application`, () => get_all_applications(id));

    useEffect(() => {
        if (data) setApplication(data?.data);
    }, [data]);

    if (error) toast.error(error);

    return (
        <>
            {isLoading ? (
                <div className="flex flex-col items-center justify-center w-full h-screen bg-gray-100">
                    <InfinitySpin width="200" color="#4f46e5" />
                    <p className="mt-4 text-xs uppercase">Loading Resources Hold Tight...</p>
                </div>
            ) : (
                <>
                    <NavBar />
                    <div className="w-full pt-20 bg-gray-50">
                        <div className="p-6 mx-auto max-w-7xl">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                {/* Main Content */}
                                <div className="col-span-2">
                                    <h1 className="text-4xl font-bold text-indigo-600">Engineering Manager Developer Experience</h1>
                                    <p className="mt-4 text-gray-600">In the world of AI, behavioral predictions are leading the charge to better machine learning...</p>

                                    <section className="mt-8">
                                        <h2 className="text-2xl font-semibold">The Role</h2>
                                        <p className="mt-2 text-gray-600">
                                            As a Senior Client Engineer, you’ll work alongside other engineers, designers, and product managers...
                                        </p>
                                    </section>

                                    <section className="mt-8">
                                        <h2 className="text-2xl font-semibold">About You</h2>
                                        <p className="mt-2 text-gray-600">
                                            You love building great software. Your work could be supporting new feature development...
                                        </p>
                                    </section>

                                    <section className="mt-8">
                                        <h2 className="text-2xl font-semibold">Things You Might Do</h2>
                                        <ul className="pl-6 mt-2 text-gray-600 list-disc">
                                            <li>Give back to the community via open source and blog posts.</li>
                                            <li>Travel and meet colleagues as part of our remote-first lifestyle...</li>
                                            <li>Interact directly with internal and external clients...</li>
                                        </ul>
                                    </section>
                                </div>

                                {/* Sidebar */}
                                <div className="p-6 bg-white rounded-lg shadow-lg">
                                    <div className="flex flex-col items-center">
                                        <img src="/company-logo.png" alt="Company Logo" className="w-16 h-16 rounded-full" />
                                        <h3 className="mt-4 text-lg font-semibold">Medium Inc.</h3>
                                        <p className="mt-1 text-gray-500">London, UK / Remote Friendly</p>
                                        <p className="mt-1 text-gray-500">$75K - $100K</p>
                                        <button className="px-4 py-2 mt-4 text-white bg-indigo-600 rounded-md shadow-md hover:bg-indigo-500">
                                            Apply Now
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Related Jobs */}
                            <div className="mt-16">
                                <h2 className="text-2xl font-semibold">Related Jobs</h2>
                                <div className="mt-4 space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
                                        <div>
                                            <h3 className="font-bold">Remote Shopify Website Tester</h3>
                                            <p className="text-gray-500">GitHub - Remote</p>
                                        </div>
                                        <p className="text-indigo-600">$50K - $70K</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
