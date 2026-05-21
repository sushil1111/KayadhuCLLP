import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { servicesData } from '../data/services';
import { Helmet } from 'react-helmet-async';

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const selectedService = servicesData.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!selectedService) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Service not found</h2>
        <button onClick={() => navigate('/')} className="text-brand-teal hover:underline">
          Return to Home
        </button>
      </div>
    );
  }

  const Icon = selectedService.icon;

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0.5 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0.5 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="bg-slate-50 dark:bg-slate-900 min-h-screen flex flex-col pt-16"
    >
      <Helmet>
        <title>{selectedService.title} | Kayadu Consulting LLP</title>
        <meta name="description" content={selectedService.description} />
      </Helmet>

      {/* Header / Back Button */}
      <div className="sticky top-16 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-4 flex items-center shadow-sm">
        <div className="max-w-7xl mx-auto w-full flex items-center px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/#services')}
            className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-brand-teal transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Services</span>
          </button>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="relative w-full h-[40vh] min-h-[300px] shrink-0">
        <img
          src={selectedService.image}
          alt={selectedService.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 flex items-center space-x-6">
            <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-2xl shrink-0">
              <Icon className="w-10 h-10 text-brand-teal" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{selectedService.title}</h1>
              <p className="text-brand-teal font-medium text-lg hidden sm:block">{selectedService.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 flex-grow flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">About This Service</h2>
          <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed mb-12">
            <p>{selectedService.detailedDescription}</p>
          </div>
          
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {selectedService.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <CheckCircle2 className="w-6 h-6 text-brand-teal shrink-0" />
                <span className="text-base font-medium text-slate-700 dark:text-slate-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Action */}
        <div className="lg:w-1/3">
          <div className="sticky top-40 bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Need Assistance?</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Our team of experts is ready to help you with your {selectedService.title.toLowerCase()} needs. Get in touch with us today.
            </p>
            <button
              onClick={() => {
                navigate('/#contact');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="w-full py-4 px-6 bg-brand-teal hover:bg-brand-teal/90 text-white font-semibold text-lg rounded-xl transition-colors shadow-lg shadow-brand-teal/30"
            >
              Request This Service
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceDetail;