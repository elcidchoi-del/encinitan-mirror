import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent } from "../components/ui/card";
import { Link } from 'react-router-dom';

const PrivacyPolicyPage = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const toggleSection = (sectionId: string) => {
    setActiveSection(activeSection === sectionId ? null : sectionId);
  };

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Hero section */}
      <section className="bg-encinitan-blue text-white py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-56 h-56 bg-white/5 rounded-full -translate-x-1/3 -translate-y-1/3 blur-xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-xl"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="w-16 h-0.5 bg-white/50 mx-auto mb-6"></div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-maison-extended mb-6">Privacy Policy</h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Updated March 25, 2025
            </p>
            <div className="w-16 h-0.5 bg-white/50 mx-auto mt-6"></div>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <div className="container mx-auto px-6 py-12 md:py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-10">
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">About Us</h2>
                <p className="mb-4">
                  This site is owned and operated by LVM CALIFORNIA CORP ("We"), who is a data 
                  controller that collects and utilizes data and is also a processor of personal data under applicable 
                  data protection law. As stated in this Privacy Policy, "LVM CALIFORNIA CORP Companies" 
                  includes all entities LVM CALIFORNIA CORP owns, is controlled by, or is under common 
                  control with, including subsidiaries, joint ventures, or other entities in whom LVM 
                  CALIFORNIA CORP has a substantial ownership interest.
                </p>
              </CardContent>
            </Card>

            <Tabs defaultValue="information-we-collect" className="w-full">
              <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-8">
                <TabsTrigger value="information-we-collect">Information We Collect</TabsTrigger>
                <TabsTrigger value="how-we-use">How We Use Your Information</TabsTrigger>
                <TabsTrigger value="your-rights">Your Rights</TabsTrigger>
              </TabsList>
              
              <TabsContent value="information-we-collect" className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">Information We Collect From You</h3>
                <p className="mb-4">
                  By agreeing to use this site or contacting us via e-mail, social media, SMS, telephone, or other
                  methods, we may collect and process the following data about you:
                </p>

                <div className="space-y-4 ml-4">
                  <h4 className="font-medium text-lg">Information You Provide:</h4>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Forms completed on the Site</li>
                    <li>Correspondence via phone, e-mail, or otherwise</li>
                    <li>Survey responses</li>
                    <li>Transaction details</li>
                    <li>Customer service interactions</li>
                  </ul>
                </div>

                <div className="space-y-4 ml-4 mt-6">
                  <h4 className="font-medium text-lg">Information We Automatically Collect:</h4>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Technical information including IP address, login information, browser type and version</li>
                    <li>Information about your visit including URL clickstreams, products viewed or searched for</li>
                    <li>Page response times and download errors</li>
                    <li>Length of visits to certain pages and page interaction methods</li>
                  </ul>
                </div>
              </TabsContent>
              
              <TabsContent value="how-we-use" className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">How We Use Your Information</h3>
                <p className="mb-4">
                  We use your information for various purposes, including but not limited to:
                </p>

                <ul className="list-disc ml-6 space-y-2">
                  <li>Processing your requests and transactions</li>
                  <li>Providing you with services and information</li>
                  <li>Personalizing your experience on our site</li>
                  <li>Improving our website and services</li>
                  <li>Conducting market research and surveys</li>
                  <li>Administering promotions, competitions, and campaigns</li>
                  <li>Ensuring site security and preventing fraud</li>
                  <li>Complying with legal obligations</li>
                </ul>
              </TabsContent>
              
              <TabsContent value="your-rights" className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">Your Rights Under the CPRA</h3>
                <p className="mb-4">
                  California residents have the right to:
                </p>

                <ul className="list-disc ml-6 space-y-3">
                  <li>
                    <span className="font-medium">Right to Know:</span> Request what personal information we collect, use, disclose, and sell
                  </li>
                  <li>
                    <span className="font-medium">Right to Delete:</span> Request deletion of personal information we have collected
                  </li>
                  <li>
                    <span className="font-medium">Right to Correct:</span> Request correction of inaccurate personal information
                  </li>
                  <li>
                    <span className="font-medium">Right to Opt-Out:</span> Opt out of the sale or sharing of personal information
                  </li>
                  <li>
                    <span className="font-medium">Right to Limit:</span> Limit the use and disclosure of sensitive personal information
                  </li>
                </ul>

                <div className="bg-neutral-100 p-4 rounded-lg mt-6">
                  <p className="text-sm">
                    For detailed information about exercising these rights, please visit our{" "}
                    <Link to="/do-not-sell" className="text-encinitan-blue underline hover:text-blue-700">
                      Do Not Sell My Personal Information
                    </Link>{" "}
                    page or contact us using the information below.
                  </p>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-10 border-t pt-8">
              <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
              <p className="mb-2">
                Please contact the LVM CALIFORNIA CORP Privacy Office or submit a question or request
                regarding your privacy rights:
              </p>
              <ul className="space-y-2 mt-4">
                <li className="flex items-center">
                  <span className="font-medium mr-2">Address:</span> 
                  <span>85 Encinitas Blvd, Encinitas, CA 92024</span>
                </li>
                <li className="flex items-center">
                  <span className="font-medium mr-2">Phone:</span> 
                  <span>760-942-7455</span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-gray-600">
                We will not respond to requests that are not privacy-related.
              </p>
            </div>
          </div>

          <div className="flex justify-center space-x-6 mt-8">
            <Link 
              to="/terms" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Terms & Conditions
            </Link>
            <Link 
              to="/do-not-sell" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Do Not Sell My Information
            </Link>
            <Link 
              to="/opt-out-preferences" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Opt-Out Preferences
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage; 