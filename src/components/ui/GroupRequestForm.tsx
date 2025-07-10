import { useState, type FormEvent } from 'react';
import { motion, Variants } from 'framer-motion';

const GroupRequestForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    guests: '',
    rooms: '',
    message: '',
    marketingConsent: false
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

    setFormData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Validation for required fields
    if (!formData.fullName || !formData.email || !formData.startDate || !formData.endDate) {
      setFormError('Please fill in all required fields.');
      return;
    }

    // In a real app, you would send this data to a server
    console.log('Form submitted:', formData);

    // Reset form and show success message
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      startDate: '',
      endDate: '',
      startTime: '',
      endTime: '',
      guests: '',
      rooms: '',
      message: '',
      marketingConsent: false
    });
    setFormError('');
    setFormSubmitted(true);

    // Reset submission status after 5 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  // Animation variants with proper TypeScript types
  const formAnimation: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemAnimation: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl text-center font-maison-extended uppercase mb-4 text-encinitan-dark">Request Info</h2>
          <div className="w-24 h-1 bg-encinitan-rust mx-auto mb-10 rounded-full"></div>
        </motion.div>

        {formSubmitted ? (
          <motion.div 
            className="bg-green-100 border border-green-400 text-green-700 px-8 py-6 rounded-lg mb-6 shadow-md"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-maison-extended mb-2">Thank You!</h3>
            <p>We appreciate your interest in group accommodations at The Encinitan. Our team will contact you shortly to discuss your needs and create a tailored experience for your group.</p>
          </motion.div>
        ) : formError ? (
          <motion.div 
            className="bg-red-100 border border-red-400 text-red-700 px-8 py-6 rounded-lg mb-6 shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-maison-extended mb-2">Oops!</h3>
            <p>{formError}</p>
          </motion.div>
        ) : null}

        <motion.p 
          className="text-center mb-10 text-sm text-encinitan-text/80"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          "*" indicates required fields
        </motion.p>

        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={formAnimation}
        >
          <div className="grid grid-cols-1 gap-8">
            <motion.div variants={itemAnimation}>
              <label htmlFor="fullName" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                placeholder="FULL NAME"
              />
            </motion.div>

            <motion.div variants={itemAnimation}>
              <label htmlFor="email" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                placeholder="EMAIL ADDRESS"
              />
            </motion.div>

            <motion.div variants={itemAnimation}>
              <label htmlFor="phone" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                placeholder="PHONE"
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div variants={itemAnimation}>
                <label htmlFor="startDate" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                  Preferred Start Date *
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  required
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                />
              </motion.div>

              <motion.div variants={itemAnimation}>
                <label htmlFor="endDate" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                  Preferred End Date *
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  required
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div variants={itemAnimation}>
                <label htmlFor="startTime" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                  Preferred Start Time
                </label>
                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                />
              </motion.div>

              <motion.div variants={itemAnimation}>
                <label htmlFor="endTime" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                  Preferred End Time
                </label>
                <input
                  type="time"
                  id="endTime"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div variants={itemAnimation}>
                <label htmlFor="guests" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                  Number of Guests
                </label>
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                  placeholder="NUMBER OF GUESTS"
                />
              </motion.div>

              <motion.div variants={itemAnimation}>
                <label htmlFor="rooms" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                  Number of Rooms
                </label>
                <input
                  type="number"
                  id="rooms"
                  name="rooms"
                  value={formData.rooms}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                  placeholder="NUMBER OF ROOMS"
                />
              </motion.div>
            </div>

            <motion.div variants={itemAnimation}>
              <label htmlFor="message" className="block text-sm font-medium uppercase mb-2 text-encinitan-dark">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-encinitan-rust rounded-md bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-encinitan-rust/50"
                placeholder="Tell us about your event and any special requirements"
              />
            </motion.div>

            <motion.div className="flex items-start" variants={itemAnimation}>
              <div className="flex items-center h-5">
                <input
                  id="marketingConsent"
                  name="marketingConsent"
                  type="checkbox"
                  checked={formData.marketingConsent}
                  onChange={handleChange}
                  className="focus:ring-encinitan-rust h-5 w-5 text-encinitan-rust border-gray-300 rounded"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="marketingConsent" className="font-medium text-encinitan-dark">
                  I agree to receive marketing emails from The Encinitan.
                </label>
              </div>
            </motion.div>

            <motion.div 
              className="text-center mt-8"
              variants={itemAnimation}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                type="submit"
                className="px-10 py-4 bg-encinitan-rust text-white font-maison-extended uppercase hover:bg-encinitan-rust/90 transition-all duration-300 rounded-md shadow-md hover:shadow-lg"
              >
                Submit Request
              </button>
            </motion.div>
          </div>
        </motion.form>

        <motion.p 
          className="text-sm text-encinitan-text/80 mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          By requesting info, you are agreeing to our{' '}
          <a href="/privacy-policy" className="text-encinitan-rust hover:underline">
            Privacy Policy
          </a>
          .
        </motion.p>
      </div>
    </div>
  );
};

export default GroupRequestForm;
