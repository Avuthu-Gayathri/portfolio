import { Award, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      logo: '☁️',
      color: 'from-orange-400 to-orange-600',
      link: 'https://drive.google.com/file/d/1UlCsas9TMPVzxMQlAxv3S7mZ-V5KBCFJ/view?usp=drivesdk',
    },
    {
      title: 'Red Hat Certified Enterprise Application Developer',
      issuer: 'Red Hat',
      logo: '🎓',
      color: 'from-red-500 to-red-700',
      link: 'https://www.credly.com/badges/f58626f2-cce1-4458-896d-aad1342c2a08/public_url',
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Certifications
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all transform hover:-translate-y-2 duration-300"
              >
                <div className={`h-2 bg-gradient-to-r ${cert.color}`}></div>
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center text-white text-3xl shadow-lg`}
                    >
                      {cert.logo}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {cert.title}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Award size={16} />
                        <span className="text-sm">{cert.issuer}</span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors font-medium group"
                  >
                    <span>View Certification</span>
                    <ExternalLink
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
