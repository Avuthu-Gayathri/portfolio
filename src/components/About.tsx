import { Target, Code, Users, Zap } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Technical Expertise',
      description: 'Proficient in programming and web development',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Problem Solver',
      description: 'Strong analytical skills for efficient solutions',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Quick Learner',
      description: 'Eager to learn and adapt to new technologies',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Team Player',
      description: 'Motivated to collaborate on innovative projects',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-800 rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed text-center">
              I am a computer science enthusiast with proficiency in programming and web
              development, strong analytical skills, and a passion for building reliable and
              efficient software solutions. I am adaptable, eager to learn new technologies, and
              motivated to collaborate on innovative projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
