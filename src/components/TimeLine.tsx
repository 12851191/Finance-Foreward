'use client'
import { motion } from 'framer-motion'

const timelineItems = [
  {
    title: 'Educational Programs',
    description: 'We develop age-appropriate, interactive curricula tailored to different grade levels — from basic money concepts for elementary students to budgeting, investing, and help build credit for high schoolers.',
    icon: '📚',
  },
  {
    title: 'School & Community Partnerships',
    description: 'We collaborate with schools, educators, and community centers to bring our programs directly to students nationwide. Our goal is to integrate financial education into everyday learning environments.',
    icon: '🏫',
  },
  {
    title: 'Workshops & Events',
    description: 'Through engaging workshops, speaker events, and hands-on simulations, we make financial learning practical and fun. Topics include saving, spending, goal setting, entrepreneurship, and digital finance',
    icon: '🗣️',
  },
  {
    title: 'Digital Resources',
    description: 'Our free online tools, games, and guides make learning about money accessible to students and families at any time — whether in the classroom or at home',
    icon: '💻',
  },
  {
    title: 'Looking Ahead',
    description: 'We’re on a mission to reach students across the country, helping them build confidence and make informed financial decisions early in life. Because we know that when students are financially empowered, their futures are too.',
    icon: '🚀',
  },
]

export default function Timeline() {
  return (
    <div className="relative flex justify-center py-20">
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-300" />

      <div className="flex flex-col gap-20 max-w-4xl w-full px-4">
        {timelineItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`relative w-full md:w-1/2 px-6 py-4 rounded-lg shadow-lg bg-white ${
              index % 2 === 0 ? 'self-start ml-10' : 'self-end mr-10'
            }`}
          >
            <div className="absolute -left-10 top-4 text-2xl">{item.icon}</div>
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-gray-700">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}