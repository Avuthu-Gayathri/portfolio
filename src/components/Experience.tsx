import { Briefcase, Calendar, CheckCircle } from 'lucide-react';

export default function Experience() {
  const achievements = [
    'Built responsive web applications using HTML, CSS, JavaScript, React',
    'Improved cross-browser performance by 30%',
    'Optimized load times by 15%',
    'Integrated backend APIs using Node.js and Express',
    'Collaborated with UI/UX teams, increasing engagement by 25%',
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Experience
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-blue-200 dark:bg-blue-900"></div>

            <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 md:p-10 border-l-4 md:border-l-0 md:border-t-4 border-blue-600">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Briefcase size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Web Developer Intern
                  </h3>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-2">
                    Prodigy Infotech
                  </p>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar size={18} />
                    <span>May 2024 – June 2024</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <CheckCircle
                      size={20}
                      className="flex-shrink-0 text-green-500 dark:text-green-400 mt-1 group-hover:scale-110 transition-transform"
                    />
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {achievement}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
