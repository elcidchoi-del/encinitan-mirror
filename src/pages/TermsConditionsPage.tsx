import { useState } from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Link } from 'react-router-dom';

const TermsConditionsPage = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-maison-extended mb-6">Terms and Conditions</h1>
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
            <div className="prose max-w-none mb-8">
              <p className="text-lg">
                Welcome to the website and mobile application of LVM CALIFORNIA CORP ("We," "us," 
                or "Our"). By accessing or using this website, application, or service (collectively, the "Site"), 
                you agree to comply with and be bound by the following Terms and Conditions. Please read 
                these terms carefully before using the Site. If you do not agree to these terms, you must not use 
                the Site.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                  1. Proprietary Rights
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  <p className="mb-4">
                    As between you and LVM CALIFORNIA CORP, LVM CALIFORNIA CORP owns, solely and 
                    exclusively, all rights, title, and interest in and to the Site, including all content, code, data, and 
                    materials. Your use of the Site does not grant you ownership of any content or materials you may 
                    access. You may view and make single copies of content for personal, non-commercial use only. 
                    Any unauthorized use of the Site or its content may violate copyright, trademark, and other laws.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">
                  2. Trademarks
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  <p className="mb-4">
                    The trademarks, logos, and service marks displayed on the Site are the property of LVM 
                    CALIFORNIA CORP or their respective owners. You may not use these trademarks without 
                    prior written permission. Unauthorized use may result in legal action.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                  3. User Information
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  <p className="mb-4">
                    By using the Site, you may provide certain personal information ("User Information"). Our 
                    collection and use of this information are governed by our Privacy Policy, which is incorporated 
                    into these Terms and Conditions by reference. You are responsible for ensuring the accuracy of 
                    the information you provide.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">
                  4. AI and Automated Decision-Making
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  <p className="mb-4">
                    We may use artificial intelligence (AI) and automated decision-making technologies to 
                    enhance your experience on the Site. These technologies may be used to:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Personalize your experience</li>
                    <li>Recommend products, services, or offers based on your preferences</li>
                    <li>Analyze usage patterns to improve our services</li>
                    <li>Detect and prevent fraudulent activities</li>
                    <li>Process transactions and requests more efficiently</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-lg font-semibold">
                  5. User Conduct
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  <p className="mb-4">
                    When using the Site, you agree not to:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe upon the rights of others</li>
                    <li>Interfere with or disrupt the operation of the Site</li>
                    <li>Attempt to gain unauthorized access to the Site or its systems</li>
                    <li>Use automated means to access or use the Site without our permission</li>
                    <li>Transmit any viruses, malware, or other harmful code</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-lg font-semibold">
                  6. Limitation of Liability
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  <p className="mb-4">
                    To the maximum extent permitted by law, LVM CALIFORNIA CORP shall not be liable for any 
                    direct, indirect, incidental, special, consequential, or exemplary damages arising from or relating 
                    to your use of the Site, even if we have been advised of the possibility of such damages.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger className="text-lg font-semibold">
                  7. Changes to Terms
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  <p className="mb-4">
                    We reserve the right to modify these Terms and Conditions at any time. Your continued use of 
                    the Site after such modifications constitutes your acceptance of the revised terms.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-10 pt-6 border-t">
              <p className="text-base">
                By using this Site, you acknowledge that you have read, understood, and agree to be bound by these 
                Terms and Conditions. If you do not agree to these terms, please do not use the Site.
              </p>
            </div>
          </div>

          <div className="flex justify-center space-x-6 mt-8">
            <Link 
              to="/privacy-policy" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Privacy Policy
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

export default TermsConditionsPage; 