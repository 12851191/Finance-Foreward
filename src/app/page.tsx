import TypingText from '@/components/TypingText';
import Timeline from '@/components/TimeLine';
import FloatingFinanceIcons from '@/components/Icons';
import TestimonialCarousel from '@/components/Reviews2';

export default function Home() {
  return (
    <div>
    <div className="z-0 relative min-h-screen bg-white/5">
      <FloatingFinanceIcons />  
    <div className="container mx-auto py-20 px-4 text-center flex flex-col w-full relative overflow-hidden">
    <div className="fixed left-0 top-0 z-[-2] h-screen w-full bg-lightModeBg bg-lightModeGradient transition-colors duration-[inherit] dark:bg-darkModeBg dark:bg-darkModeGradient"></div>
      <div className='w-full text-center max-w-5xl mx-auto flex flex-col items-center'>
        <div className='h-40 md:h-24'></div>
        <div className='bg-white/40 backdrop-blur-md p-8 rounded-xl shadow-md mb-4'>
        <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold relative z-10" data-style="line-height: 150%;">
          <span className="font-bold text-tertiary">Making Finance </span>
          <TypingText />
        </h1>
        </div>

        <div className='h-4 md:h-2'></div>
        <p className='text-lg text-four'>Finance Forward:  Learn Today.  Lead  Tomorrow.</p>
        <div className='h-7 md:h-7'></div>
        <button className="mb-8 md:mb-20 rounded-lg bg-gradient-to-r from-sky-500 to-teal-500 text-white text-lg px-8 py-2 flex flex-row items-center gap-2 font-medium relative z-10 shadow-[0_0_15px_rgba(99,102,241,0.8)] hover:shadow-[0_0_25px_rgba(139,92,246,1)] transition-all duration-300 hover:brightness-125 animate-gradient">Start Here</button>
        <div className="mt-48 sm:mt-20 grid grid-cols-3 sm:grid-cols-3 gap-30 content-center bg-white/40 backdrop-blur-md p-8 rounded-xl shadow-md">
          <div className='flex flex-col items-center text-center'>
            <p className="pb-1 text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent animate-gradient ">350+</p>
            <p className="h1color text-lg">Students Impacted</p>
          </div>
          <div className='flex flex-col items-center text-center'>
            <p className="pb-1 text-3xl sm:text-5xl font-bold bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent animate-gradient ">97%</p>
            <p className="h1color text-lg">Stronger Engagement</p>
         </div>
          <div className='flex flex-col items-center text-center'>
            <p className="pb-1 text-3xl sm:text-5xl font-bold bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent animate-gradient ">100%</p>
           <p className="h1color text-lg">FREE Forever</p>
          </div>
        </div>
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center  p-8 rounded-xl ">
            <h2 className="text-4xl font-extrabold text-four mb-6">Our Mission</h2>
            <p className="text-four text-lg leading-relaxed font-medium">
            Finance Forward is a Non-Profit Organization dedicated to advancing financial literacy by providing accessible, engaging, and age-appropriate resources to students from elementary through high school across the United States. We aim to empower the next generation with the knowledge and confidence to make informed financial decisions and build a secure and prosperous future
            </p>
          </div>
        </section>
      </div>
    </div>
    <div className='px-8 md:px-16 lg:px-32 py-16 items-center mx-auto flex flex-col md:flex-row lg:gap-32 md:gap-16 w-full max-h-full"'>  
          <div className='w-full md:w-1/2 grow flex justify-center flex-col'>
          <h1 className="text-3xl md:text-4xl text-left font-extrabold mb-6 text-four pb-6">Why is it beneficial to be smart with your money from a young age?</h1>
           <div className="space-y-10">
            {[
              "Being smart with money young builds good habits",
              "You learn to save, budget, and avoid debt",
              "Your money grows more over time",
              "You feel more in control and less stressed",
              "It helps you reach goals like college or travel",
              "You become more independent and confident",
            ].map((text, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 ${
                  i % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className="flex-shrink-0 text-3xl text-emerald-600">💡</div>
                <p className="text-base sm:text-base bg-white/60 backdrop-blur-md p-3 rounded-xl shadow text-gray-800">
                  {text}
                </p>
              </div>
            ))}
            </div>
          </div>
        <div className="bg-black border border-slate-800 p-4 bg-w-full md:w-1/2 grow ml-4 mt-8 rounded-xl max-h-full dark"></div>
    </div>
    <div className='h-40 md:h-32'></div>
      <div className='max-w-4xl mx-auto'>
              <h1 className="text-3xl md:text-4xl text-center font-extrabold mb-5 text-four">How we work</h1>
        <p className="text-four text-lg leading-relaxed text-center font-medium">
        At Finance Forward, we believe that financial literacy is a lifelong skill that starts early. Our approach combines accessibility, engagement, and empowerment to equip students from elementary through high school with the knowledge and tools to make smart money choices.
                    </p>
    <Timeline />
    </div>
      <div className='h-128 md:h-64'></div>
    <div className='px-8 md:px-16 lg:px-32 py-16 items-center mx-auto flex flex-col md:flex-row lg:gap-32 md:gap-16 w-full max-h-full"'>  
      <div className="bg-black border border-slate-800 p-4 bg-w-full md:w-1/2 grow ml-4 mt-8 rounded-xl max-h-full dark"></div>
      <div className='w-full md:w-1/2 grow flex justify-center flex-col'>
        <h1 className="text-3xl md:text-4xl text-left font-extrabold mb-6 text-four pb-6">Problems we are trying to solve:
</h1>
      <div className="space-y-10">
            {[
              "Only 23% of high school students in the U.S. are required to take a personal finance course to graduate",
              "38% of teens say they don’t feel confident managing money",
              "Nearly 75% of college students report feeling stressed about their finances",
              "Only 1 in 3 students can correctly answer basic questions about interest, inflation, and budgeting",
              "Over 50% of college students have less than $1,000 in savings",
              "In 2023, the average American lost $1,506 due to a lack of financial knowledge",
            ].map((text, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 ${
                  i % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className="flex-shrink-0 text-3xl text-emerald-600">⚠️</div>
                <p className="text-base sm:text-base bg-white/60 backdrop-blur-md p-3 rounded-xl shadow text-gray-800">
                  {text}
                </p>
              </div>
            ))}
            </div>
      </div>
    </div>
    <TestimonialCarousel />
    <div className='max-w-4xl mx-auto'>
      
    </div>
    </div>
    </div>
  );
}