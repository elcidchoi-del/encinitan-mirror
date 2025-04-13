import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Building, MapPin, Users, FileText } from 'lucide-react';

// Placeholder data - Replace with actual data source/API call
const allJobs = [
  { id: 1, title: 'Front Desk Associate', department: 'Guest Services', location: 'Encinitas, CA', description: 'Assist guests with check-in/out, reservations, and inquiries.' },
  { id: 2, title: 'Housekeeping Supervisor', department: 'Housekeeping', location: 'Encinitas, CA', description: 'Oversee housekeeping staff and ensure cleanliness standards.' },
  { id: 3, title: 'Maintenance Technician', department: 'Maintenance', location: 'Encinitas, CA', description: 'Perform routine maintenance and repairs throughout the property.' },
  { id: 4, title: 'Marketing Coordinator', department: 'Marketing', location: 'Remote', description: 'Develop and execute marketing campaigns across various channels.' },
  { id: 5, title: 'Restaurant Server', department: 'Food & Beverage', location: 'Encinitas, CA', description: 'Provide excellent dining experiences for our guests.' },
];

const companyCulture = {
  title: "Life at The Encinitan",
  description: "We're more than just a hotel; we're a team dedicated to creating unforgettable coastal experiences. Our culture thrives on collaboration, guest focus, and a shared passion for the Encinitas lifestyle.",
  values: [
    { title: 'Guest First', description: 'We prioritize guest satisfaction above all.', icon: Users },
    { title: 'Teamwork Makes the Dream Work', description: 'Collaboration and mutual support are key.', icon: Users },
    { title: 'Embrace the Coast', description: 'We embody the relaxed, welcoming spirit of Encinitas.', icon: MapPin },
    { title: 'Strive for Excellence', description: 'Continuous improvement in everything we do.', icon: Building },
  ],
};

const applicationInfo = {
  title: "How to Apply",
  steps: [
    "Find an open position that matches your skills and interests.",
    "Prepare your resume, highlighting relevant experience.",
    "Write a cover letter expressing your interest in the role and The Encinitan.",
    "Click the \"Apply Now\" button on the job listing.",
    "Complete the online application form and upload your documents.",
    "Our HR team will review applications and contact qualified candidates.",
  ],
  requiredDocs: "Resume and Cover Letter are required for most positions.",
};

export default function Careers() {
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  // Derive unique departments and locations for filters
  const departments = useMemo(() => [
    'all', 
    ...new Set(allJobs.map(job => job.department))
  ], []);
  const locations = useMemo(() => [
    'all', 
    ...new Set(allJobs.map(job => job.location))
  ], []);

  // Filter jobs based on selected criteria
  const filteredJobs = useMemo(() => {
    return allJobs.filter(job => 
      (departmentFilter === 'all' || job.department === departmentFilter) &&
      (locationFilter === 'all' || job.location === locationFilter)
    );
  }, [departmentFilter, locationFilter]);

  // Animation variants
  const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
  const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

  return (
    <div className="min-h-screen bg-gray-50 py-16 sm:py-24 font-sans">
      <motion.div
        className="container mx-auto px-4"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        {/* Header */}
        <motion.section className="text-center mb-16" variants={fadeInUp}>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Join Our Team</h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Become part of The Encinitan family and help us create memorable experiences for our guests.
          </p>
        </motion.section>

        {/* Job Listings Section */}
        <motion.section className="mb-16" variants={fadeInUp}>
          <h2 className="font-serif text-3xl font-semibold text-gray-800 mb-8 text-center">Open Positions</h2>
          
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-full sm:w-[200px] text-sm">
                <SelectValue placeholder="Filter by Department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept} className="text-sm">
                    {dept === 'all' ? 'All Departments' : dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full sm:w-[200px] text-sm">
                <SelectValue placeholder="Filter by Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(loc => (
                  <SelectItem key={loc} value={loc} className="text-sm">
                    {loc === 'all' ? 'All Locations' : loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Job List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => (
                <motion.div key={job.id} variants={fadeInUp}>
                  <Card className="h-full flex flex-col">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold">{job.title}</CardTitle>
                      <CardDescription className="text-sm text-gray-500 pt-1">
                        <span className="inline-flex items-center mr-4">
                          <Building className="w-3.5 h-3.5 mr-1.5" /> {job.department}
                        </span>
                        <span className="inline-flex items-center">
                          <MapPin className="w-3.5 h-3.5 mr-1.5" /> {job.location}
                        </span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-gray-600">{job.description}</p>
                    </CardContent>
                    <div className="p-4 pt-0 mt-auto">
                      <Button className="w-full text-sm py-2 h-auto">Apply Now</Button>
                    </div>
                  </Card>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-500 md:col-span-2 lg:col-span-3 text-center py-8">
                No open positions match your current filters. Please check back later or adjust your criteria.
              </p>
            )}
          </div>
        </motion.section>

        {/* Company Culture Section */}
        <motion.section className="mb-16 bg-white p-8 sm:p-12 rounded-lg shadow-sm border border-gray-200" variants={fadeInUp}>
          <h2 className="font-serif text-3xl font-semibold text-gray-800 mb-4 text-center">{companyCulture.title}</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">{companyCulture.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyCulture.values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="bg-primary/10 text-primary rounded-full p-3">
                    <value.icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Application Process Section */}
        <motion.section variants={fadeInUp}>
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-2xl sm:text-3xl font-semibold text-gray-800">{applicationInfo.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                {applicationInfo.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
              <div className="flex items-start p-4 bg-blue-50 border border-blue-200 rounded-md text-blue-800 text-sm">
                <FileText className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                <p>{applicationInfo.requiredDocs}</p>
              </div>
            </CardContent>
          </Card>
        </motion.section>

      </motion.div>
    </div>
  );
} 