import React from 'react'
import { motion } from 'framer-motion'
import { SiReact, SiTailwindcss, SiFirebase } from 'react-icons/si'

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-tr from-white via-sky-50 to-pink-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              HIMANSHU TRIPATHI
            </h1>
            <p className="text-blue-600 font-medium mt-1">React Native Developer</p>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="text-right">
              <div>+91 8700003141</div>
              <div>Himanshutripath19901@gmail.com</div>
              <div>Bengaluru</div>
            </div>
          </div>
        </motion.header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Main content */}
          <section className="md:col-span-2 space-y-6">
            {/* Hero card */}
            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl bg-white shadow-lg"
            >
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold" style={{animation: 'float 3s ease-in-out infinite'}}>
                  HT
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Professional Overview</h2>
                  <p className="mt-2 text-gray-600 text-sm">
                    Passionate React Native developer with over 2.5 years of experience delivering enterprise-grade mobile applications that are fast, scalable and user-focused. Skilled in solving real-world problems, integrating high-impact third-party tools, and writing native Android code when needed.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs">React Native</span>
                    <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs">Firebase</span>
                    <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs">Salesforce</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Experience */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl bg-white shadow"
            >
              <h3 className="text-lg font-semibold mb-3">Work Experience</h3>

              <article className="mb-4">
                <h4 className="font-semibold">Sr. React Native Developer — Utilitarian Labs Pvt. Ltd.</h4>
                <div className="text-xs text-gray-500">Bengaluru | April 2023 - Present</div>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Led end-to-end development of high-performance mobile apps for Bisleri India, improving eCommerce transaction success rate by <strong>30%</strong> and reducing app load time by <strong>25%</strong>.</li>
                  <li>Collaborated with Salesforce engineers & product teams to integrate REST APIs, Firebase, Salesforce APIs, and real-time analytics via MoEngage.</li>
                  <li>Delivered scalable solutions enabling real-time tracking, personalized notifications, and geo-services for enhanced user engagement.</li>
                </ul>
              </article>

              <article>
                <h4 className="font-semibold">JavaScript SME — Chegg (Remote)</h4>
                <div className="text-xs text-gray-500">Dec 2021 - Dec 2022</div>
                <p className="text-sm text-gray-700 mt-2">Provided expert guidance on JavaScript concepts, resolving 100+ complex programming queries monthly and developing tutorials that improved learner outcomes by <strong>15%</strong>.</p>
              </article>
            </motion.div>

            {/* Projects */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="p-6 rounded-2xl bg-white shadow"
            >
              <h3 className="text-lg font-semibold mb-4">Selected Projects</h3>

              <div className="grid gap-4">
                <ProjectCard
                  title="Bisleri @ Doorstep App"
                  desc="Built from scratch using React Native CLI, Redux Toolkit, Firebase, and Salesforce APIs. Achieved 40% faster checkout and 20% increase in returning users through optimized UI and performance tuning."
                  tags={["React Native","Redux","Firebase"]}
                />
                <ProjectCard
                  title="Bottles for Change (CSR)"
                  desc="Developed with Salesforce and Firebase integration enabling bottle recycling tracking, push notifications and rewards. Improved user participation by 35% in the first 3 months."
                  tags={["Salesforce","Firebase","Push Notifications"]}
                />
                <ProjectCard
                  title="Rockland Field Sales App"
                  desc="Offline-first cross-platform solution for field sales agents: GPS visit tracking, productivity logging and digitized reporting — resulted in 45% increase in field efficiency."
                  tags={["Offline-first","Maps","Sync"]}
                />
              </div>
            </motion.div>
          </section>

          {/* Right: Sidebar */}
          <aside className="space-y-6">
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-2xl bg-white shadow"
            >
              <h4 className="font-semibold">Skills</h4>
              <ul className="mt-3 text-sm text-gray-700 grid grid-cols-1 gap-2">
                <li>Languages: JavaScript, TypeScript, HTML, CSS</li>
                <li>Frameworks: React Native CLI, Redux Toolkit, Expo, React Query</li>
                <li>Cloud & Backend: Firebase (Auth, Firestore, Functions), REST APIs, Salesforce APIs</li>
                <li>Mobile features: Push Notifications, Offline Sync, Maps Integration</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="p-6 rounded-2xl bg-white shadow"
            >
              <h4 className="font-semibold">Education</h4>
              <div className="text-sm text-gray-700 mt-2">
                <div>Bachelor of Technology (CSE) — SDIET YMCA, Faridabad (2019 - 2023)</div>
                <div className="mt-1 font-medium">CGPA: 7.848</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-2xl bg-white shadow"
            >
              <h4 className="font-semibold">Certifications & Achievements</h4>
              <ul className="text-sm text-gray-700 mt-2 list-disc ml-5">
                <li>4x NPTEL Certificates — IoT, Data & Analytics, Python</li>
                <li>Salesforce PDI Certificate</li>
                <li>Microsoft Excel Certificate</li>
                <li>Inter School TATA Essay — Gold Medalist</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-sky-400 text-white text-center"
            >
              <h5 className="font-semibold">Contact</h5>
              <div className="text-sm mt-2">+91 8700003141</div>
              <div className="text-sm">Himanshutripath19901@gmail.com</div>
              <a className="inline-block mt-3 underline" href="#">LinkedIn</a>
            </motion.div>
          </aside>
        </main>

        <footer className="mt-10 text-center text-sm text-gray-500">
          Built with React, Tailwind & Framer Motion — Designed for recruiters & hiring managers.
        </footer>
      </div>
    </div>
  )
}

function ProjectCard({title, desc, tags}){
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
      className="p-4 rounded-xl border border-gray-100 bg-white"
    >
      <h5 className="font-semibold">{title}</h5>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map(t=> <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded-full">{t}</span>)}
      </div>
    </motion.div>
  )
}
