import { useState } from 'react';
import { ResumeOptimizer } from './services/resumeOptimizer';
import { PDFGenerator } from './utils/pdfGenerator';
import { ResumePreview } from './components/ResumePreview';
import { OptimizedResume } from './types/resume';

export function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [oldResume, setOldResume] = useState('');
  const [optimizedResume, setOptimizedResume] = useState<OptimizedResume | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleOptimize = () => {
    if (!jobDescription.trim() || !oldResume.trim()) {
      alert('Please provide both job description and your current resume.');
      return;
    }

    setIsProcessing(true);
    
    setTimeout(() => {
      const result = ResumeOptimizer.optimizeResume(oldResume, jobDescription);
      setOptimizedResume(result);
      setShowPreview(true);
      setIsProcessing(false);
    }, 1500);
  };

  const handleDownloadPDF = async () => {
    if (!optimizedResume) return;

    try {
      await PDFGenerator.generateFromHTML('resume-preview', 'optimized-resume.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      PDFGenerator.generatePDF(optimizedResume, 'optimized-resume.pdf');
    }
  };

  const handleReset = () => {
    setJobDescription('');
    setOldResume('');
    setOptimizedResume(null);
    setShowPreview(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 relative overflow-hidden py-8 px-4">
      {/* Dynamic Gradient Mesh Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/30 to-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-400/30 to-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-gradient-to-bl from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Glassmorphism Container */}
      <div className="relative max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight">
              AI Resume Builder
            </h1>
            <div className="h-1.5 w-32 bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 mx-auto rounded-full mb-6"></div>
            <p className="text-xl md:text-2xl text-white/90 font-medium max-w-3xl mx-auto">
              Transform your resume with intelligent keyword optimization and ATS-friendly formatting
            </p>
          </div>

          {!showPreview ? (
            <>
              {/* Input Section */}
              <div className="grid lg:grid-cols-2 gap-8 mb-10">
                
                {/* Job Description Card */}
                <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 p-8 hover:shadow-2xl hover:bg-white/80 transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg mr-4">
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Job Description</h2>
                      <p className="text-sm text-gray-600 mt-1">Paste the target job posting</p>
                    </div>
                  </div>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the complete job description here including requirements, responsibilities, and preferred skills..."
                    className="w-full h-80 p-6 border-3 border-indigo-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 hover:border-indigo-300 transition-all duration-200 resize-none text-gray-800 placeholder-gray-400 bg-white/90 shadow-inner text-base"
                  />
                  <p className="mt-4 text-sm text-gray-600 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Include all requirements for best keyword matching
                  </p>
                </div>

                {/* Old Resume Card */}
                <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 p-8 hover:shadow-2xl hover:bg-white/80 transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg mr-4">
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Your Current Resume</h2>
                      <p className="text-sm text-gray-600 mt-1">Your existing resume content</p>
                    </div>
                  </div>
                  <textarea
                    value={oldResume}
                    onChange={(e) => setOldResume(e.target.value)}
                    placeholder="Paste your current resume here including all sections: contact info, summary, experience, education, skills, projects, etc..."
                    className="w-full h-80 p-6 border-3 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-500/50 focus:border-purple-500 hover:border-purple-300 transition-all duration-200 resize-none text-gray-800 placeholder-gray-400 bg-white/90 shadow-inner text-base"
                  />
                  <p className="mt-4 text-sm text-gray-600 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    All data processed locally - never stored
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleOptimize}
                  disabled={isProcessing}
                  className="group relative px-12 py-5 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isProcessing ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Optimizing Your Resume...
                      </>
                    ) : (
                      <>
                        <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Optimize Resume with AI
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>

              {/* Features Section */}
              <div className="mt-16 grid md:grid-cols-3 gap-6">
                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-xl hover:bg-white/70 transition-all duration-300 border border-white/40">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 shadow-md">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Preserve All Skills</h3>
                  <p className="text-sm text-gray-700">Never removes your existing technical and soft skills</p>
                </div>

                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-xl hover:bg-white/70 transition-all duration-300 border border-white/40">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 shadow-md">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Smart AI Matching</h3>
                  <p className="text-sm text-gray-700">Adds job-relevant keywords from description</p>
                </div>

                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-xl hover:bg-white/70 transition-all duration-300 border border-white/40">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 shadow-md">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">ATS-Optimized PDF</h3>
                  <p className="text-sm text-gray-700">Professional format ready for submission</p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Success Message */}
              {optimizedResume && (
                <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl p-8 shadow-2xl mb-8 border-2 border-green-300">
                  <div className="flex items-start">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg mr-4 flex-shrink-0">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white mb-4">Resume Successfully Optimized!</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="flex items-center text-white">
                          <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="font-semibold">All existing skills preserved</span>
                        </div>
                        <div className="flex items-center text-white">
                          <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="font-semibold">Job-relevant keywords added</span>
                        </div>
                        <div className="flex items-center text-white">
                          <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="font-semibold">Skills properly categorized</span>
                        </div>
                        <div className="flex items-center text-white">
                          <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="font-semibold">ATS-friendly formatting</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Resume Preview Card */}
              {optimizedResume && (
                <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/50 mb-8">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-3xl font-black text-gray-900">Your Optimized Resume</h2>
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-bold text-green-700">ATS-Optimized</span>
                    </div>
                  </div>
                  <ResumePreview resume={optimizedResume} />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleDownloadPDF}
                  className="group relative px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download as PDF
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                <button
                  onClick={handleReset}
                  className="group relative px-10 py-5 bg-gradient-to-r from-slate-600 to-slate-700 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Create New Resume
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </>
          )}

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-white/20 text-center">
            <p className="text-white/80 text-sm font-medium">
              ✨ Built with AI-powered optimization • Tailwind CSS • React
            </p>
            <p className="text-white/60 text-xs mt-2">
              🔒 Your data is processed locally and never stored
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
