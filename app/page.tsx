"use client";

import Image from "next/image";
import pp from '../public/ppp.png';

import ThemeToggle from '../components/theme-toggle';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTwitter, FaGithub } from "react-icons/fa";
import { Card, CardContent } from "@/components/ui/card";
import image1 from '../public/1.jpg'
import image2 from '../public/2.jpg'
import image3 from '../public/3.jpg'
import image4 from '../public/4.jpg'
import image5 from '../public/5.jpg'
import image6 from '../public/6.jpg'
import { useEffect, useState } from "react";

import { ArrowRight } from "lucide-react";

const titles = [
  "Full Stack Developer",
  "Store Manager",
  "Options Trader",
  "Web Designer",
  "Investor",
];

export default function Home() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000); // Change title every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
      <div className="mx-auto max-w-xl px-4 py-20">
        <motion.header
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between mb-12"
        >
          <div className="w-20 h-20 rounded-full overflow-hidden">
            <Image 
              src={pp} 
              alt="profile picture" 
              className="cursor-pointer transition-all duration-300 hover:scale-110"
            />
          </div>
          <ThemeToggle />
        </motion.header>

        <main className="space-y-8">
          <section className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-1"
            >
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-500 via-indigo-500 to-sky-500 bg-clip-text text-transparent inline-block">
  Jijo Jacob
</h1>
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTitleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="text-gray-600 dark:text-gray-400 font-extrabold"
                >
                  {titles[currentTitleIndex]}
                </motion.p>
              </AnimatePresence>
              <p className="text-gray-600 dark:text-gray-400 font-extralight">Kerala, India</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-3"
            >
              <h2 className="text-lg font-semibold">Delivering Excellence Through Expertise and Adaptability </h2>
              <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
              Experienced Store Manager with 7 years of expertise in operations, inventory management, and team leadership. Transitioned to Web Development, skilled in MERN stack, building responsive applications and APIs. Active trader and investor with expertise in Indian equity markets, commodities, and cryptocurrency, leveraging analytical skills to identify market trends and make informed decisions. Strong in problem-solving, adaptability, and delivering results across diverse domains.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <Button 
                rel="noopener noreferrer" 
                className="rounded-full bg-gradient-to-r from-green-600 to-indigo-500 text-white transition-transform hover:scale-105"
              >
                Resume
              </Button>
              <Link href="https://www.linkedin.com/in/jijojacob988/" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                <FaLinkedinIn className="w-6 h-6" />
              </Link>
              <Link href="https://github.com/Jijojacob988" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                <FaGithub className="w-6 h-6" />
              </Link>
              <Link href="https://www.instagram.com/jijojacob_/?igsh=MnhqYnh2dWQ3ZDNn#" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                <FaInstagram className="w-6 h-6" />
              </Link>
              <Link href="https://www.facebook.com/itsjijojacob?rdid=4rWNSSTDKpPmlHAu&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BE1iHMebC%2F#" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                <FaFacebook className="w-6 h-6" />
              </Link>
              <Link href="https://x.com/Jijojacob_?t=jYdFsHyJA0FzoWK3PrE-bg&s=09" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                <FaTwitter className="w-6 h-6" />
              </Link>
            </motion.div>
          </section>

          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-green-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent inline-block">Experience</h2>

            <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="font-semibold text-lg">Full Stack Web Developer</p>
                <p className="text-blue-600 dark:text-blue-400">TechnoWorld Solutions</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">May, 2024 - October, 2026</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
              <span className="text-black dark:text-white font-semibold">Full Stack Developer</span> with hands-on experience in developing and maintaining responsive web applications using modern <span className="text-black dark:text-white font-semibold">frontend</span> and <span className="text-black dark:text-white font-semibold">backend</span> technologies. Proficient in building clean, user-friendly interfaces and implementing reliable server-side logic to deliver scalable software solutions.
            </p>
            <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
              Skilled in designing and integrating <span className="text-black dark:text-white font-semibold">RESTful APIs</span> to enable seamless communication between frontend interfaces and backend services. Experienced in working with <span className="text-black dark:text-white font-semibold">databases</span> to design schemas, manage data efficiently, and implement smooth <span className="text-black dark:text-white font-semibold">CRUD</span> operations across applications.
            </p>
            <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
              Focused on identifying and resolving bugs, optimizing overall <span className="text-black dark:text-white font-semibold">application performance</span>, and ensuring reliable functionality across features. Collaborated closely on delivering maintainable code and user-centric software solutions tailored to project requirements.
            </p>
          </div>

            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-semibold text-lg">Full Stack Developer</p>
                  <p className="text-blue-600 dark:text-blue-400">Freelance</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">December, 2023-Present</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  <span className="text-black dark:text-white font-semibold">Web Developer</span> with hands-on experience in building responsive and user-centric applications using the <span className="text-black dark:text-white font-semibold">MERN stack</span>. Proficient in developing dynamic front-end interfaces with <span className="text-black dark:text-white font-semibold">React</span> and implementing robust backend solutions with <span className="text-black dark:text-white font-semibold">Node.js</span> and <span className="text-black dark:text-white font-semibold">Express</span>. Experienced in managing databases with <span className="text-black dark:text-white font-semibold">MongoDB</span> to ensure seamless data flow and storage.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Skilled in creating <span className="text-black dark:text-white font-semibold">RESTful APIs</span>, integrating third-party services, and optimizing application performance to meet business requirements. Strong understanding of <span className="text-black dark:text-white font-semibold">Redux</span> for state management and enhancing application efficiency. Experienced in designing intuitive UI/UX and ensuring cross-browser compatibility for enhanced user experience.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Collaborated with cross-functional teams to develop tailored solutions, ensuring smooth deployment and continuous improvement. Contributed to code reviews, troubleshooting, and knowledge sharing to maintain code quality and project standards. Passionate about staying updated with the latest technologies to build scalable and high-performance web applications.
</p>

            </div>
            
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-semibold text-lg">Equity,Options & Crypto Trader/Investor</p>
                  <p className="text-blue-600 dark:text-blue-400">Self Employed</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">December, 2019-Present</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  <span className="text-black dark:text-white font-semibold">Active Trader and Investor</span> with extensive experience in the <span className="text-black dark:text-white font-semibold">Indian equity market</span>, <span className="text-black dark:text-white font-semibold">commodities</span>, and <span className="text-black dark:text-white font-semibold">cryptocurrency</span>. Proficient in analyzing market trends, identifying trading opportunities, and making data-driven decisions to maximize returns. Experienced in executing trades across multiple asset classes with a focus on risk management and capital preservation.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Skilled in using <span className="text-black dark:text-white font-semibold">technical analysis</span> tools, interpreting <span className="text-black dark:text-white font-semibold">chart patterns</span>, and applying <span className="text-black dark:text-white font-semibold">indicators</span> such as RSI, MACD, and moving averages to formulate effective trading strategies. Experienced in leveraging <span className="text-black dark:text-white font-semibold">fundamental analysis</span> to assess company performance and long-term investment potential.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Adapted to the dynamic nature of financial markets by continuously refining strategies and staying informed about global economic events. Strong understanding of portfolio diversification, risk management, and position sizing to ensure sustainable growth. Passionate about exploring new market opportunities and leveraging insights to optimize trading performance.
</p>


            </div>

            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-semibold text-lg">Store Manager</p>
                  <p className="text-blue-600 dark:text-blue-400">Platinum Agencies</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">October, 2016-October, 2023</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  <span className="text-black dark:text-white font-semibold">Experienced Store Manager</span> with 7 years of expertise in overseeing <span className="text-black dark:text-white font-semibold">retail and wholesale operations</span>, ensuring smooth inventory management, supplier coordination, and sales growth. Led a team of 20 employees, focusing on <span className="text-black dark:text-white font-semibold">training, task delegation</span>, and performance optimization to enhance operational efficiency.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Proficient in <span className="text-black dark:text-white font-semibold">inventory control</span>, supplier negotiation, and developing wholesale pricing strategies to optimize bulk sales and maintain quality standards. Experienced in managing <span className="text-black dark:text-white font-semibold">financial operations</span> including billing, vendor payments, and cash flow management, ensuring accuracy and compliance with company policies.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Skilled in analyzing <span className="text-black dark:text-white font-semibold">sales trends</span> and stock movement to adjust procurement plans and reduce stock loss by implementing effective audit and reconciliation processes. Demonstrated ability to resolve escalated customer and vendor issues, fostering smooth business relationships. Played a pivotal role in introducing <span className="text-black dark:text-white font-semibold">digital billing systems</span> and enhancing staff productivity through structured training programs.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Consistently delivered measurable results, including a <span className="text-black dark:text-white font-semibold">30% increase in sales</span> and a <span className="text-black dark:text-white font-semibold">20% reduction in stock loss</span> through optimized inventory and pricing strategies. Strong in leadership, problem-solving, and ensuring operational excellence in a fast-paced retail and wholesale environment.
</p>

            </div>

            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-semibold text-lg">Junior Software Engineer</p>
                  <p className="text-blue-600 dark:text-blue-400">Tech Mahindra</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">May, 2016-September 2016</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  <span className="text-black dark:text-white font-semibold">Junior Software Engineer</span> at <span className="text-black dark:text-white font-semibold">Tech Mahindra</span> with hands-on experience in supporting software development and maintenance. Contributed to <span className="text-black dark:text-white font-semibold">application testing</span>, <span className="text-black dark:text-white font-semibold">bug resolution</span>, and ensuring smooth deployment processes.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Gained exposure to working in an <span className="text-black dark:text-white font-semibold">agile environment</span>, collaborating with cross-functional teams to meet project timelines and quality standards. Assisted in analyzing <span className="text-black dark:text-white font-semibold">system requirements</span> and contributed to improving application performance and user experience.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Developed a strong foundation in <span className="text-black dark:text-white font-semibold">software lifecycle management</span> and technical documentation. Enhanced problem-solving abilities and troubleshooting skills through practical exposure to various technical challenges in a dynamic IT environment.
</p>
<p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl">
  Adapted quickly to new technologies and workflows, showcasing a commitment to continuous learning and professional growth. Demonstrated flexibility in supporting team initiatives and contributing effectively to project success.
</p>

            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-green-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent inline-block">Education</h2>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium">Bachelor of Computer Applications</p>
                  <p className="text-blue-600 dark:text-blue-400">Marian College Kuttikkanam (Autonomous)</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">April, 2013-2016</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium">Higher Secondary: Biology Science</p>
                  <p className="text-blue-600 dark:text-blue-400">St. Joseph&apos;s HSS, Peruvanthanam</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">April, 2011-2013</p>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-green-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent inline-block">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Card className="bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 transition-transform duration-300 hover:scale-105 cursor-pointer">
                <CardContent className="p-4">
                <a
  href="https://tomato-food-delapp-react.web.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image src={image1} alt="Project 1" className="rounded-lg mb-4" />
</a>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Food Delivery App</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">MERN, Stripe</p>
                    </div>
                    <Button
  variant="ghost"
  size="icon"
  onClick={() => window.open("https://github.com/Jijojacob988/Tomatoo", "_blank")}
>
  <ArrowRight />
</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 transition-transform duration-300 hover:scale-105 cursor-pointer">
                <CardContent className="p-4">
                <a
  href="https://aesthetic-mousse-2eec31.netlify.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image src={image2} alt="Project 1" className="rounded-lg mb-4" />
</a>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Cryptocurrency Price Tracker</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">React, coingecko api</p>
                    </div>
                    <Button
  variant="ghost"
  size="icon"
  onClick={() => window.open("https://github.com/Jijojacob988/Cryptoplace---Crypto-price-tracker", "_blank")}
>
  <ArrowRight />
</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 transition-transform duration-300 hover:scale-105 cursor-pointer">
                <CardContent className="p-4">
                <a
  href="https://funny-monstera-176f90.netlify.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image src={image3} alt="Project 1" className="rounded-lg mb-4" />
</a>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Movie Streaming App</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">React, Firebase</p>
                    </div>
                    <Button
  variant="ghost"
  size="icon"
  onClick={() => window.open("https://github.com/Jijojacob988/Netflixx-clone", "_blank")}
>
  <ArrowRight />
</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 transition-transform duration-300 hover:scale-105 cursor-pointer">
                <CardContent className="p-4">
                <a
  href="https://trendify-e-commerce.web.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image src={image4} alt="Project 1" className="rounded-lg mb-4" />
</a>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">E-Commerce App</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">MERN</p>
                    </div>
                    <Button
  variant="ghost"
  size="icon"
  onClick={() => window.open("https://github.com/Jijojacob988/Trendify-E-Commerce-Backend", "_blank")}
>
  <ArrowRight />
</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 transition-transform duration-300 hover:scale-105 cursor-pointer">
                <CardContent className="p-4">
                <a
  href="https://music-stream-app-fe.onrender.com/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image src={image5} alt="Project 1" className="rounded-lg mb-4" />
</a>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Music Streaming App</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">MERN</p>
                    </div>
                    <Button
  variant="ghost"
  size="icon"
  onClick={() => window.open("https://github.com/Jijojacob988/music-stream-app", "_blank")}
>
  <ArrowRight />
</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 transition-transform duration-300 hover:scale-105 cursor-pointer">
                <CardContent className="p-4">
                <a
  href="https://jijojacob988.github.io/Green-Earth/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image src={image6} alt="Project 1" className="rounded-lg mb-4" />
</a>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Travel Website</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Html, CSS</p>
                    </div>
                    <Button
  variant="ghost"
  size="icon"
  onClick={() => window.open("https://github.com/Jijojacob988/Green-Earth", "_blank")}
>
  <ArrowRight />
</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            <p className="text-gray-500">
  @ 2025{" "}
  <a
    href="https://jijojacob.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-500 hover:underline"
  >
    Jijo Jacob
  </a>
</p>

          </motion.section>
        </main>
      </div>
    </div>
  );
}
