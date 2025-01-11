import NavBar from '@/components/NavBar';
import Select from 'react-select';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { post_job } from '@/Services/job';
import { useRouter } from 'next/router';

export default function PostAJob() {
    const user = useSelector(state => state.User.userData);
    const router = useRouter();

    const [formData, setFormData] = useState({
        user: user?._id,
        title: '',
        salary: 0,
        email: '',
        company: '',
        description: '',
        job_category: '',
        job_type: '',
        job_experience: '',
        job_vacancy: 0,
        job_deadline: '',
        distance: 0,
    });

    const [error, setError] = useState({});

    const validateFields = () => {
        const newErrors = {};
        const requiredFields = ['title', 'salary', 'email', 'company', 'description', 'job_category', 'job_type', 'job_experience', 'job_vacancy', 'job_deadline', 'distance'];
        requiredFields.forEach(field => {
            if (!formData[field]) newErrors[field] = `${field.replace('_', ' ')} is required`;
        });
        setError(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateFields()) return;

        if (!formData.user) return toast.error("Please Login First");

        const res = await post_job(formData);
        if (res.success) {
            toast.success(res.message);
            setTimeout(() => router.push('/frontend/displayJobs'), 1000);
        } else {
            toast.error(res.message);
        }
    };

    const jobTypeOptions = [
        { value: 'fulltime', label: 'Full Time' },
        { value: 'parttime', label: 'Part Time' },
        { value: 'internship', label: 'Internship' },
        { value: 'contract', label: 'Contract' },
    ];

    const renderInputField = (label, id, type = 'text', placeholder) => (
        <div className='flex flex-col items-start justify-center w-full mb-4'>
            <label htmlFor={id} className='mb-1 text-base font-semibold'>{label} :</label>
            <input
                onChange={(e) => setFormData({ ...formData, [id]: e.target.value })}
                type={type}
                id={id}
                className='w-full px-3 py-2 mb-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                placeholder={placeholder}
            />
            {error[id] && <p className="text-sm text-red-500">{error[id]}</p>}
        </div>
    );

    return (
        <>
            <NavBar />
            <div className='flex flex-col items-center justify-center w-full py-20 bg-gray-50'>
                <h1 className='py-2 mt-4 mb-8 text-2xl font-bold tracking-wide text-gray-800 uppercase border-b-4 border-indigo-500 md:text-3xl lg:text-4xl'>Submit A Job</h1>
                <form onSubmit={handleSubmit} className="w-full px-4 py-6 bg-white rounded-lg shadow-md sm:w-3/4 md:w-1/2 lg:w-2/5">
                    {renderInputField('Title', 'title', 'text', 'Enter title of job')}
                    {renderInputField('Salary', 'salary', 'number', 'Enter salary for this job')}
                    {renderInputField('Email', 'email', 'email', 'Enter contact email')}
                    {renderInputField('Company', 'company', 'text', 'Enter company name')}
                    {renderInputField('Description', 'description', 'text', 'Enter job description')}
                    {renderInputField('Job Category', 'job_category', 'text', 'Enter job category')}
                    <div className='flex flex-col items-start justify-center w-full mb-4'>
                        <label className='mb-1 text-base font-semibold'>Job Type :</label>
                        <Select
                            onChange={(e) => setFormData({ ...formData, job_type: e.value })}
                            placeholder="Select Job Type"
                            options={jobTypeOptions}
                        />
                        {error.job_type && <p className="text-sm text-red-500">{error.job_type}</p>}
                    </div>
                    {renderInputField('Experience', 'job_experience', 'text', 'Enter experience required')}
                    {renderInputField('Vacancies', 'job_vacancy', 'number', 'Enter number of vacancies')}
                    {renderInputField('Deadline', 'job_deadline', 'date', 'Enter deadline')}
                    {renderInputField('Distance', 'distance', 'number', 'Enter distance')}
                    <button type="submit" className='w-full py-3 mt-4 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-500'>Submit</button>
                </form>
            </div>
            <ToastContainer />
        </>
    );
}
