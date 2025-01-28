import { motion, AnimatePresence } from 'framer-motion'
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Link from 'next/link'
import Router from 'next/router'
import { login_me } from '@/Services/auth'
import Cookies from 'js-cookie'
import { useDispatch } from 'react-redux'
import { setUserData } from '@/Utils/UserSlice'
import NavBar from '@/components/NavBar'

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeInOut',
      when: 'beforeChildren',
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
}

const buttonVariants = {
  hover: { scale: 1.02 },
  tap: { scale: 0.98 }
}

export default function Login() {
  const dispatch = useDispatch()
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [error, setError] = useState({ email: "", password: "" })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.email) {
      setError({ ...error, email: "Email Field is Required" })
      return
    }
    if (!formData.password) {
      setError({ ...error, password: "Password Field is required" })
      return
    }

    const res = await login_me(formData)
    if (res.success) {
      Cookies.set('token', res?.finalData?.token)
      localStorage.setItem('user', JSON.stringify(res?.finalData?.user))
      dispatch(setUserData(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null))
      Router.push('/')
    } else {
      toast.error(res.message)
    }
  }

  useEffect(() => {
    if (Cookies.get('token')) {
      Router.push('/')
    }
  }, [])

  return (
    <>
      <NavBar />
      <div className='w-full h-screen bg-gradient-to-br from-indigo-600 to-purple-700'>
        <AnimatePresence>
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center justify-center h-screen px-6 py-8 mx-auto text-center"
          >
            <motion.div
              variants={containerVariants}
              className="w-full max-w-md p-8 space-y-6 shadow-2xl bg-white/90 backdrop-blur-lg rounded-xl"
            >
              <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-bold text-transparent text-gray-900 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
                  Welcome Back
                </h1>
                <p className="mt-2 text-gray-600">Lets Get Started.</p>
              </motion.div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div variants={itemVariants} className="text-left">
                  <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">Email</label>
                  <input
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 transition-all border border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    placeholder="name@company.com"
                  />
                  {error.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-500"
                    >
                      {error.email}
                    </motion.p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants} className="text-left">
                  <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-700">Password</label>
                  <input
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    type="password"
                    id="password"
                    className="w-full px-4 py-3 transition-all border border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    
                    placeholder="••••••••"
                  />
                  {error.password && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-500"
                    >
                      {error.password}
                    </motion.p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="remember"
                      type="checkbox"
                      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <label htmlFor="remember" className="ml-2 text-sm text-gray-600">Remember me</label>
                  </div>
                  <Link href="/auth/forget-password" className="text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700">
                    Forgot password?
                  </Link>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <motion.button
                    type="submit"
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="w-full px-6 py-3 font-semibold text-white transition-all rounded-lg shadow-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/30"
                  >
                    Sign In
                  </motion.button>
                </motion.div>

                <motion.p variants={itemVariants} className="text-center text-gray-600">
                  Dont have an account?{' '}
                  <Link href="/auth/register" className="font-medium text-indigo-600 transition-colors hover:text-indigo-700">
                    Sign up
                  </Link>
                </motion.p>
              </form>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <ToastContainer />
      </div>
    </>
  )
}