import React, { useEffect, useState } from 'react'

import { motion, AnimatePresence } from 'framer-motion'

import { Star } from 'lucide-react'

function Testimonials() {

  const testimonials = [

    {
      name: 'Rahul Sharma',
      company: 'TechNova Solutions',
      review:
        'Kayadhu Consultancy helped us streamline taxation and compliance processes with exceptional professionalism.',
      rating: 5,
    },

    {
      name: 'Priya Mehta',
      company: 'Mehta Enterprises',
      review:
        'Their financial advisory services gave our business better clarity and growth direction.',
      rating: 5,
    },

    {
      name: 'Amit Desai',
      company: 'Desai Infra',
      review:
        'Very reliable consultancy team. They simplified GST filings and compliance management for us.',
      rating: 5,
    },

    {
      name: 'Sneha Kulkarni',
      company: 'SK Retail',
      review:
        'Professional support, transparent communication, and timely guidance throughout our business operations.',
      rating: 5,
    },

  ]

  const [index, setIndex] = useState(0)

  // Auto Slide
  useEffect(() => {

    const interval = setInterval(() => {

      setIndex((prev) =>
        prev === testimonials.length - 2 ? 0 : prev + 1
      )

    }, 3500)

    return () => clearInterval(interval)

  }, [])

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 py-24 transition-colors duration-300"
    >

      {/* Glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center">

          <p className="text-secondary font-semibold mb-4">
            Client Reviews
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-primary dark:text-white">
            Trusted By Businesses
          </h2>

        </div>

        {/* Slider */}
        <div className="mt-20 overflow-hidden">

          <motion.div
            className="flex gap-8"
            animate={{
              x: `-${index * 50}%`,
            }}
            transition={{
              duration: 0.8,
              ease: 'easeInOut',
            }}
          >

            {testimonials.map((item, i) => (

              <div
                key={i}
                className="min-w-[100%] md:min-w-[48%]"
              >

                <div className="h-full bg-white dark:bg-slate-950 border border-borderColor dark:border-slate-800 rounded-[32px] p-8 shadow-xl">

                  {/* Stars */}
                  <div className="flex items-center gap-1">

                    {[...Array(item.rating)].map((_, index) => (

                      <Star
                        key={index}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />

                    ))}

                  </div>

                  {/* Review */}
                  <p className="mt-6 text-lg leading-8 text-textGray dark:text-gray-400">

                    "{item.review}"

                  </p>

                  {/* User */}
                  <div className="mt-8">

                    <h3 className="text-xl font-bold text-primary dark:text-white">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-secondary text-sm">
                      {item.company}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </motion.div>

        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">

          {testimonials.slice(0, testimonials.length - 1).map((_, i) => (

            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === i
                  ? 'bg-secondary w-10'
                  : 'bg-gray-300 dark:bg-slate-700 w-3'
              }`}
            />

          ))}

        </div>

      </div>

    </section>
  )
}

export default Testimonials