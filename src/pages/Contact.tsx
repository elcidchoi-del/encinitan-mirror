import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import axios from 'axios';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: '',
  });
  
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormError('');
    
    try {
      const response = await axios.post('/api/contact', formData);
      if (response.data.success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', phone: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        throw new Error(response.data.message || 'Failed to send message');
      }
    } catch (error) {
      setFormStatus('error');
      setFormError(error instanceof Error ? error.message : 'Failed to send message');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const stagger: Variants = {
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 font-sans"
      style={{ backgroundImage: "url('/images/hero-contact.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/25 z-0"></div>
      
      <motion.div 
        className="max-w-7xl mx-auto relative z-10"
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={stagger}
      >
        <motion.div className="text-center mb-12 sm:mb-16" variants={fadeInUp}>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight shadow-sm">
            Catch Your Wave
          </h1>
          <p className="text-lg sm:text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed tracking-wide shadow-sm">
            Your serene coastal escape awaits. Get in touch to plan your stay.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div className="space-y-8" variants={stagger}>
            <motion.div variants={fadeInUp}>
              <Card className="bg-white/95 backdrop-blur-sm border-gray-200/80 shadow-md overflow-hidden">
                <CardHeader className="bg-gray-50/80 p-5 sm:p-6 border-b border-gray-200/80">
                  <CardTitle className="font-serif text-xl sm:text-2xl font-semibold text-gray-800 tracking-tight">
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 sm:p-6 space-y-5">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-red flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-md text-gray-900 mb-0.5 tracking-wide">Address</h3>
                      <p className="text-gray-700 text-sm leading-snug">
                        85 Encinitas Boulevard,<br />
                        Encinitas, CA 92024
                      </p>
                      <a 
                        href="https://maps.google.com/?q=85+Encinitas+Boulevard,+Encinitas,+CA+92024" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-red hover:underline transition-colors mt-1.5 inline-block font-medium tracking-wide"
                      >
                        View on Map
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-red flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-md text-gray-900 mb-0.5 tracking-wide">Phone</h3>
                      <a href="tel:7609427455" className="text-gray-700 hover:text-red transition-colors text-sm tracking-wide">
                        760.942.7455
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-red flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-md text-gray-900 mb-0.5 tracking-wide">Email</h3>
                      <a href="mailto:frontdesk@encinitan.com" className="text-gray-700 hover:text-red transition-colors text-sm tracking-wide">
                        frontdesk@encinitan.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className="overflow-hidden rounded-lg shadow-md border border-gray-200/80">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26937.55894886515!2d-117.31159123022464!3d33.03690400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc0c42a69e163f%3A0x638ba9329445e2fc!2s85%20Encinitas%20Blvd%2C%20Encinitas%2C%20CA%2092024%2C%20USA!5e0!3m2!1sen!2sus!4v1719350461619!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, height: '300px' }}
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[300px] sm:h-[350px]"
                title="The Encinitan Hotel & Suites Map"
              />
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="bg-white/95 backdrop-blur-sm border-gray-200/80 shadow-md overflow-hidden h-full">
              <CardHeader className="bg-gray-50/80 p-5 sm:p-6 border-b border-gray-200/80">
                 <CardTitle className="font-serif text-xl sm:text-2xl font-semibold text-gray-800 tracking-tight">
                   Send Us a Message
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  {formStatus === 'success' && (
                    <motion.div 
                      className="bg-green-100/90 border border-green-300 text-green-900 rounded-md p-3 mb-5 flex items-center space-x-2.5 text-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    >
                      <CheckCircle className="w-4 h-4 flex-shrink-0" />
                      <p className="font-medium tracking-wide">Message sent successfully! We'll be in touch soon.</p>
                    </motion.div>
                  )}
                  {formStatus === 'error' && (
                    <motion.div 
                      className="bg-red-100/90 border border-red-300 text-red-900 rounded-md p-3 mb-5 flex items-center space-x-2.5 text-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <p className="font-medium tracking-wide">{formError || 'Something went wrong. Please try again.'}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1 tracking-wide">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      placeholder="Your Name"
                      className="text-sm focus:ring-red/50 focus:border-red placeholder:text-gray-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 tracking-wide">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      placeholder="you@example.com"
                      className="text-sm focus:ring-red/50 focus:border-red placeholder:text-gray-400"
                    />
                  </div>
                  
                   <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1 tracking-wide">
                      Subject <span className="text-red-600">*</span>
                    </label>
                    <Input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      placeholder="Reason for contacting"
                      className="text-sm focus:ring-red/50 focus:border-red placeholder:text-gray-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1 tracking-wide">
                      Phone <span className="text-gray-500 text-xs">(Optional)</span>
                    </label>
                    <Input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your Phone Number"
                      className="text-sm focus:ring-red/50 focus:border-red placeholder:text-gray-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1 tracking-wide">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      required
                      aria-required="true"
                      placeholder="How can we help?"
                      className="text-sm focus:ring-red/50 focus:border-red placeholder:text-gray-400"
                    />
                  </div>
                  
                  <motion.div whileTap={{ scale: 0.99 }} className="pt-1">
                    <Button 
                      type={formStatus === 'submitting' ? 'button' : 'submit'}
                      className={`w-full py-2.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${formStatus === 'submitting' ? 'bg-red/60 cursor-not-allowed' : 'bg-red text-light-tan hover:bg-dark'}`}
                    >
                      {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
} 