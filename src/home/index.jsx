import Header from '@/components/custom/Header'
import { useUser } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'

const steps = [
  {
    n: '01',
    title: 'Tell us about you',
    body: 'Answer a few simple prompts about your experience, skills, achievements, and career goals.',
  },
  {
    n: '02',
    title: 'Let AI do the writing',
    body: 'Your resume summary, experience, and skills are intelligently written and structured for you.',
  },
  {
    n: '03',
    title: 'Export and apply',
    body: 'Download your polished resume as a PDF and keep improving it as you apply for new roles.',
  },
]

function Home() {
  const { isSignedIn, isLoaded } = useUser()
  const ctaHref = isSignedIn ? '/dashboard' : '/auth/sign-in'
  const ctaLabel = isSignedIn ? 'Go to dashboard' : 'Start building for free'

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAFAFC] text-[#171827] font-sans">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Background decorations */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-200/30 blur-3xl" />
        <div className="pointer-events-none absolute right-[-150px] top-32 h-[400px] w-[400px] rounded-full bg-indigo-200/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-14 sm:px-8 md:pt-20 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:pb-28">
          {/* HERO */}
          <div className="max-w-2xl text-center lg:text-left">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-3 py-1.5 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-violet-500" />
              <span className="text-xs font-medium tracking-wide text-violet-700">
                AI-POWERED RESUME BUILDER
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#171827] sm:text-5xl md:text-6xl lg:text-[4.2rem]">
              Build a resume that
              <span className="block bg-linear-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                gets you noticed.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#626477] sm:text-lg lg:mx-0">
              Create a professional, ATS-friendly resume in minutes.
              Let AI turn your experience into a resume that actually
              represents what you can do.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              {isLoaded ? (
                
                <Link
                    to={ctaHref}
                    className="w-full rounded-xl bg-[#171827] px-7 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-[#171827]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-violet-500/20 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 sm:w-auto"
                  >
                    {ctaLabel}
                </Link>
              ) : (
                <span
                  className="h-[3.125rem] w-full animate-pulse rounded-xl bg-gray-200 px-7 py-3.5 sm:w-48"
                  aria-hidden="true"
                />
              )}

              {isLoaded && !isSignedIn && (
                <span className="text-sm text-[#77798A]">
                  No credit card required
                </span>
              )}
            </div>

            {/* Trust indicators */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-[#77798A] lg:justify-start">
              <span className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span>
                AI-assisted writing
              </span>

              <span className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span>
                ATS-friendly
              </span>

              <span className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span>
                Export to PDF
              </span>
            </div>
          </div>

          {/* RESUME PREVIEW */}
          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            {/* Glow */}
            <div className="absolute inset-10 rounded-full bg-violet-300/30 blur-3xl" />

            {/* Resume */}
            <div className="relative rotate-1 rounded-2xl border border-white bg-white p-5 shadow-[0_30px_80px_-25px_rgba(49,46,129,0.3)] sm:p-7">
              {/* Browser-like top */}
              <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                </div>

                <span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-medium text-violet-600">
                  AI OPTIMIZED
                </span>
              </div>

              {/* Resume header */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="h-4 w-32 rounded bg-[#171827] sm:w-40" />

                  <p className="mt-2 text-xs font-medium text-gray-400">
                    Frontend Developer
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    Lagos, Nigeria · example@email.com
                  </p>
                </div>

                <div className="hidden h-12 w-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 sm:block" />
              </div>

              {/* Resume content */}
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-[1.5fr_1fr]">
                <div className="space-y-6">
                  <div>
                    <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-violet-600">
                      Experience
                    </p>

                    <div className="space-y-3">
                      <div>
                        <div className="h-2.5 w-3/4 rounded bg-gray-800" />
                        <div className="mt-2 h-2 w-1/2 rounded bg-gray-200" />
                      </div>

                      <div className="space-y-2">
                        <div className="h-1.5 w-full rounded bg-gray-100" />
                        <div className="h-1.5 w-11/12 rounded bg-gray-100" />
                        <div className="h-1.5 w-4/5 rounded bg-gray-100" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-violet-600">
                      Projects
                    </p>

                    <div className="space-y-2">
                      <div className="h-2.5 w-2/3 rounded bg-gray-800" />
                      <div className="h-1.5 w-full rounded bg-gray-100" />
                      <div className="h-1.5 w-5/6 rounded bg-gray-100" />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-violet-600">
                      Skills
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {['React', 'Next.js', 'TypeScript', 'Tailwind'].map(
                        (skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-violet-50 px-2 py-1 text-[8px] font-medium text-violet-700"
                          >
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-violet-600">
                      Education
                    </p>

                    <div className="h-2 w-4/5 rounded bg-gray-800" />
                    <div className="mt-2 h-1.5 w-2/3 rounded bg-gray-100" />
                  </div>
                </div>
              </div>

              {/* AI score */}
              <div className="absolute -bottom-5 -left-3 rounded-xl border border-gray-100 bg-white p-3 shadow-xl sm:-left-8 sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
                    <span className="text-sm font-bold text-emerald-600">
                      94
                    </span>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold text-gray-800">
                      ATS Score
                    </p>
                    <p className="text-[9px] text-gray-400">
                      Great match
                    </p>
                  </div>
                </div>
              </div>

              {/* AI floating badge */}
              <div className="absolute -right-3 -top-5 rounded-xl border border-violet-100 bg-white px-3 py-2 shadow-lg sm:-right-7">
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-600 text-[10px] text-white">
                    AI
                  </div>

                  <span className="text-[10px] font-semibold text-gray-700">
                    Resume optimized
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-t border-gray-100 bg-white px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
              How it works
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#171827] sm:text-4xl">
              From blank page to
              <span className="text-violet-600"> job-ready.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-[#77798A]">
              No blank page. No formatting headaches. Just tell us about
              yourself and let AI handle the heavy lifting.
            </p>
          </div>

          {/* Steps */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.n}
                className="group rounded-2xl border border-gray-100 bg-[#FAFAFC] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-100/40 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
                    {step.n}
                  </span>

                  <span className="text-gray-200 transition group-hover:text-violet-200">
                    →
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-semibold text-[#171827]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77798A]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#171827] px-6 py-14 text-center sm:px-10 md:py-16">
          {/* Decorative gradients */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              Your next opportunity starts here
            </span>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your experience deserves a better resume.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
              Build a polished, professional resume with AI and spend less
              time formatting and more time applying.
            </p>

            <div className="mt-8">
              {isLoaded ? (
                <Link
                  to={ctaHref}
                  className="w-full rounded-xl bg-[#171827] px-7 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-[#171827]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-violet-500/20 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 sm:w-auto"
                >
                  {ctaLabel}
                </Link>
              ) : (
                <span
                  className="inline-block h-[3.125rem] w-full max-w-[220px] animate-pulse rounded-xl bg-white/20"
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold text-[#171827]">
            Resumify<span className="text-violet-600">.</span>
          </p>

          <p className="text-xs text-gray-400">
            Build better resumes. Get noticed.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Home