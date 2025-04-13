import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from "../components/ui/Button";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Checkbox } from "../components/ui/checkbox";
import { Separator } from "../components/ui/separator";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  optOutSales: boolean;
  optOutSharing: boolean;
  confirmRequest: boolean;
};

const DoNotSellPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    optOutSales: false,
    optOutSharing: false,
    confirmRequest: false
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCheckboxChange = (id: keyof FormData, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [id]: checked
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would handle the form submission to your backend
    console.log('Form submitted with:', formData);
    setSubmitted(true);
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-maison-extended mb-6">Do Not Sell My Personal Information</h1>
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
              <h2 className="text-2xl font-semibold mb-4">Your Privacy Rights</h2>
              <p className="mb-6">
                At LVM CALIFORNIA CORP, we take your privacy seriously. We use multiple mediums, 
                including social media, advertising, and email, to deliver relevant marketing communications in 
                an effective and secure manner.
              </p>
              
              <p className="mb-6">
                To create a personalized experience and ensure you receive only relevant messaging, we may 
                share specific information about you with our partners and service providers. This policy outlines 
                your rights and choices regarding the collection, use, and sharing of your personal information.
              </p>

              <h3 className="text-xl font-semibold mb-3">California Residents</h3>
              <p className="mb-6">
                Under the <span className="font-medium">California Consumer Privacy Act (CCPA)</span> and its amendment, the <span className="font-medium">California 
                Privacy Rights Act (CPRA)</span>, residents of California have specific rights regarding how 
                companies collect, use, disclose, and share personal information.
              </p>

              <p className="mb-6">
                To provide an optimal user experience and deliver relevant messaging, we use industry-standard 
                advertising practices that may be considered a "sale" or "share" under the CPRA.
              </p>
            </div>

            <div className="bg-neutral-100 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4">What is a "Sale" or "Share"?</h3>
              <ul className="space-y-4">
                <li className="flex">
                  <span className="text-encinitan-blue font-bold text-lg mr-2">•</span>
                  <p>
                    A <span className="font-medium">"sale"</span> refers to the exchange of personal information for monetary or other valuable 
                    consideration.
                  </p>
                </li>
                <li className="flex">
                  <span className="text-encinitan-blue font-bold text-lg mr-2">•</span>
                  <p>
                    A <span className="font-medium">"share"</span> refers to the disclosure of personal information for cross-context behavioral 
                    advertising purposes, regardless of monetary consideration.
                  </p>
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Examples of How We May "Sell" or "Share" Information:</h3>
              <ol className="list-decimal ml-6 space-y-3">
                <li>
                  Allowing advertising networks that we partner with to place cookies or other tracking 
                  technologies through our sites.
                </li>
                <li>
                  Sharing pseudonymized or hashed identifiers with advertising networks and other 
                  partners to create audiences for online advertising efforts.
                </li>
              </ol>
            </div>

            <Separator className="my-8" />

            {!submitted ? (
              <div>
                <h3 className="text-xl font-semibold mb-6">Opt-Out Request Form</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input 
                        id="firstName" 
                        name="firstName" 
                        value={formData.firstName}
                        onChange={handleChange}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input 
                        id="lastName" 
                        name="lastName" 
                        value={formData.lastName}
                        onChange={handleChange}
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                    />
                    <p className="text-sm text-gray-500">
                      We'll use this email to communicate about your request.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h4 className="font-medium">I would like to opt out of:</h4>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="optOutSales" 
                        checked={formData.optOutSales}
                        onCheckedChange={(checked: boolean | "indeterminate") => 
                          handleCheckboxChange('optOutSales', checked === true)
                        }
                      />
                      <Label 
                        htmlFor="optOutSales" 
                        className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        The sale of my personal information
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="optOutSharing" 
                        checked={formData.optOutSharing}
                        onCheckedChange={(checked: boolean | "indeterminate") => 
                          handleCheckboxChange('optOutSharing', checked === true)
                        }
                      />
                      <Label 
                        htmlFor="optOutSharing" 
                        className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        The sharing of my personal information for cross-context behavioral advertising
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-4">
                    <Checkbox 
                      id="confirmRequest" 
                      checked={formData.confirmRequest}
                      onCheckedChange={(checked: boolean | "indeterminate") => 
                        handleCheckboxChange('confirmRequest', checked === true)
                      }
                      required
                    />
                    <Label 
                      htmlFor="confirmRequest" 
                      className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I confirm that I am the consumer whose personal information is the subject of this request
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full md:w-auto bg-encinitan-blue hover:bg-blue-800"
                    disabled={!formData.confirmRequest}
                  >
                    Submit Request
                  </Button>
                </form>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-green-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <h3 className="text-xl font-semibold mb-3">Request Received</h3>
                <p className="mb-4">
                  Thank you for submitting your request. We have received it and will process it according to applicable laws.
                </p>
                <p className="text-sm text-gray-600">
                  You will receive a confirmation email shortly at {formData.email}.
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-center space-x-6 mt-8">
            <Link 
              to="/privacy-policy" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Terms & Conditions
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

export default DoNotSellPage; 