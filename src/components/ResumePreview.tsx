import { OptimizedResume } from '../types/resume';

interface ResumePreviewProps {
  resume: OptimizedResume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  return (
    <div id="resume-preview" className="bg-white max-w-4xl mx-auto p-8 rounded-lg shadow-inner">
      {/* Header */}
      <div className="border-b-2 border-gradient-to-r from-blue-600 to-indigo-600 pb-4 mb-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">{resume.name}</h1>
        <p className="text-gray-600 text-sm flex flex-wrap items-center gap-2">
          {resume.contactInfo.email && (
            <span className="inline-flex items-center">
              <svg className="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {resume.contactInfo.email}
            </span>
          )}
          {resume.contactInfo.phone && (
            <span className="inline-flex items-center">
              <svg className="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {resume.contactInfo.phone}
            </span>
          )}
          {(resume.contactInfo.city && resume.contactInfo.state) && (
            <span className="inline-flex items-center">
              <svg className="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {resume.contactInfo.city}, {resume.contactInfo.state}
            </span>
          )}
          {resume.contactInfo.linkedin && (
            <span className="inline-flex items-center text-blue-600 hover:text-blue-800">
              LinkedIn: {resume.contactInfo.linkedin.replace('https://www.linkedin.com/in/', '')}
            </span>
          )}
          {resume.contactInfo.github && (
            <span className="inline-flex items-center text-blue-600 hover:text-blue-800">
              GitHub: {resume.contactInfo.github.replace('https://github.com/', '')}
            </span>
          )}
          {resume.contactInfo.portfolio && (
            <span className="inline-flex items-center text-blue-600 hover:text-blue-800">
              Portfolio: {resume.contactInfo.portfolio}
            </span>
          )}
        </p>
      </div>

      {/* Summary */}
      {resume.summary && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Summary
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.summary}</p>
        </section>
      )}

      {/* Experience */}
      {resume.experience && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Experience
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.experience}</div>
        </section>
      )}

      {/* Education */}
      {resume.education && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Education
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.education}</div>
        </section>
      )}

      {/* Skills */}
      {resume.skills && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Skills
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.skills}</div>
        </section>
      )}

      {/* Projects */}
      {resume.projects && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Projects
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.projects}</div>
        </section>
      )}

      {/* Certifications */}
      {resume.certifications && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Certifications
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.certifications}</div>
        </section>
      )}

      {/* Achievements */}
      {resume.achievements && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Achievements
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.achievements}</div>
        </section>
      )}

      {/* Languages */}
      {resume.languages && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Languages
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.languages}</div>
        </section>
      )}

      {/* Awards */}
      {resume.awards && (
        <section className="mb-6 group">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
            Awards
          </h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">{resume.awards}</div>
        </section>
      )}
    </div>
  );
};
