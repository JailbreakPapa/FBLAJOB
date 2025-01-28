import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { register_me } from '@/Services/auth';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import NavBar from '@/components/NavBar';

const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2
    }
  }
};

const fieldVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0 }
};

const errorVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: 'auto' }
};

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  const [error, setError] = useState({ email: "", password: "", name: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (Cookies.get('token')) {
      router.push('/');
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError({ email: "", password: "", name: '' });

    try {
      if (!formData.name) throw new Error("Name field is required");
      if (!formData.email) throw new Error("Email field is required");
      if (!formData.password) throw new Error("Password field is required");

      const data = await register_me(formData);
      if (data.success) {
        toast.success(data.message);
        setTimeout(() => router.push('/auth/login'), 2000);
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
      setError(prev => ({
        ...prev,
        ...(err.message.includes('Name') && { name: err.message }),
        ...(err.message.includes('Email') && { email: err.message }),
        ...(err.message.includes('Password') && { password: err.message })
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-indigo-700">
      <NavBar />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center min-h-screen"
      >
        <motion.div
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md p-8 space-y-6 bg-white shadow-2xl rounded-xl"
        >
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-bold text-center text-indigo-600"
          >
            Create Your Account
          </motion.h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {['name', 'email', 'password'].map((field, index) => (
              <motion.div
                key={field}
                variants={fieldVariants}
                className="space-y-2"
              >
                <label className="block text-sm font-medium text-gray-700">
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                  type={field === 'password' ? 'password' : 'text'}
                  onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder={
                    field === 'email' ? 'name@company.com' : 
                    field === 'password' ? '••••••••' : 'Your name'
                  }
                />
                <AnimatePresence>
                  {error[field] && (
                    <motion.p
                      variants={errorVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      className="text-sm text-red-500"
                    >
                      {error[field]}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center w-full px-6 py-3 text-sm font-medium text-white transition-all bg-indigo-600 rounded-lg hover:bg-indigo-700"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-5 h-5 border-2 border-white rounded-full border-t-transparent"
                />
              ) : (
                'Create Account'
              )}
            </motion.button>

            <p className="text-sm text-center text-gray-600">
              Already have an account?{' '}
              <Link href="/auth/login" className="font-semibold text-indigo-600 hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </motion.div>
      </motion.div>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}