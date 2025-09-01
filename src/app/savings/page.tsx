"use client";
// import { useRef } from "react";

const sections = [
  { id: "savings", label: "What is Saving?" },
  { id: "methods", label: "Savings Methods" },
  { id: "budget", label: "What is Budgeting?" },
  { id: "budget-methods", label: "Budgeting Methods" },
  { id: "goals", label: "Goal Setting" },
];

export default function SavingsPage() {
  // const mainRef = useRef<HTMLDivElement>(null);

  return (
    <main className="bg-white text-gray-800">
      {/* Hero */}
      <section className="relative min-h-screen bg-[url('/savings.jpg')] bg-cover shadow-lg flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-black/75 z-0"></div>
        <div className="relative z-10 max-w-5xl mx-auto h-full flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-7xl font-extrabold text-white">Savings</h1>
          <p className="mt-6 text-xl text-primary max-w-4xl">
            A pool of money set aside for unexpected expenses or long‑term
            goals.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 flex gap-8">
        {/* Sidebar Nav */}
        <nav className="hidden md:block w-56 sticky top-24 self-start pr-4 border-r-3 border-gray-300">
          <ul className="space-y-4 text-green-800 font-medium">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="hover:text-green-600 transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content */}
        <div className="flex-1 space-y-12">
          <section id="savings">
            <h2 className="text-3xl font-bold text-green-800 mb-4">
              What is Saving?
            </h2>
            <p className="text-gray-700 max-w-3xl">
              Savings are a pool of money set aside for unexpected expenses or
              long‑term goals.
            </p>
          </section>

          <section id="methods">
            <h2 className="text-3xl font-bold text-green-800 mb-6">
              Savings Methods
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-green-900">
                  Bank Accounts
                </h3>
                <p className="mt-2 text-gray-700">
                  Storing savings in a bank keeps them safe and may earn
                  interest.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-green-900">
                  Piggy Banks
                </h3>
                <p className="mt-2 text-gray-700">
                  A fun way to save coins or bills at home—perfect for younger
                  savers.
                </p>
              </div>
            </div>
          </section>

          <section id="budget">
            <h2 className="text-3xl font-bold text-green-800 mb-4">
              What is Budgeting?
            </h2>
            <p className="text-gray-700 max-w-3xl">
              Budgeting means creating a plan for how to spend and save your
              money. It helps ensure you don’t run out and allows you to reach
              your financial goals.
            </p>
          </section>

          <section id="budget-methods">
            <h2 className="text-3xl font-bold text-green-800 mb-3">
              Budgeting Methods
            </h2>
            <div className="space-y-8">
              <div className="bg-green-200 p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold text-green-900">
                  50‑30‑20 Rule
                </h3>
                <ul className="list-disc list-inside text-gray-700 mt-2">
                  <li>
                    <strong>50% Needs</strong> – school supplies, lunch,
                    essentials
                  </li>
                  <li>
                    <strong>30% Wants</strong> – games, clothes, outings
                  </li>
                  <li>
                    <strong>20% Savings</strong> – for big goals or emergencies
                  </li>
                </ul>
              </div>
              <div className="bg-lightgreen p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold text-green-900">
                  Envelope Method (Cash‑Based)
                </h3>
                <ul className="list-disc list-inside text-gray-700 mt-2">
                  <li>Spending</li>
                  <li>Saving</li>
                  <li>Giving</li>
                  <li>Education or Hobby</li>
                </ul>
              </div>
              <div className="bg-green-100 p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold text-green-900">
                  Digital Budgeting Tools & Apps
                </h3>
                <p className="mt-2 text-gray-700">
                  Apps like Greenlight, GoHenry, Step, or YNAB (You Need A
                  Budget) let you manage budgeting in real time.
                </p>
              </div>
              <div className="bg-green-50  p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold text-green-900">
                  Weekly or Monthly Budget Sheet
                </h3>
                <p className="mt-2 text-gray-700">
                  Track income (allowance, gifts, job), expenses, and savings
                  progress.
                </p>
              </div>
            </div>
          </section>

          <section id="goals">
            <h2 className="text-3xl font-bold text-green-800 mb-4">
              Goal Setting
            </h2>
            <p className="text-gray-700 max-w-3xl mb-6">
              Goal setting means choosing what you want to achieve and making a
              step-by-step plan to reach it.
            </p>
            <ol className="list-decimal pl-6 space-y-3 text-gray-700">
              <li>
                <b>Choose</b> a money goal (e.g., “Save $100 for headphones”).
              </li>
              <li>
                Make it <b>SMART</b>: Specific, Measurable, Achievable,
                Realistic, Time‑bound.
              </li>
              <li>
                Break it into <b>mini-goals</b> (like weekly savings).
              </li>
              <li>
                Make a <b>plan:</b> Where will you save? How will you track it?
              </li>
              <li>
                Find ways to <b>earn more</b>, like chores or selling crafts.
              </li>
              <li>
                <b>Track</b> progress with a chart, checklist, or app.
              </li>
              <li>
                Stay <b>focused:</b> Avoid impulse buys, keep visual reminders.
              </li>
              <li>
                When you reach your goal, <b>celebrate</b>—and set another one!
              </li>
            </ol>
          </section>
        </div>
      </div>
    </main>
  );
}
