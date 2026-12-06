import { useState, useEffect, useRef } from 'react';
import { FiX, FiCheckCircle, FiAlertCircle, FiCalendar, FiClock, FiUser, FiPhone, FiScissors } from 'react-icons/fi';

const initialFormState = {
  fullName: '',
  phone: '',
  service: 'Hair',
  date: '',
  time: '',
};

const BookingModal = ({ isOpen, setIsOpen }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState({ name: '', service: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const handleClose = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsSubmitted(false);
    setErrorMessage('');
    setIsOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (errorMessage) setErrorMessage('');
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName,
          phone: formData.phone,
          service: formData.service,
          date: formData.date,
          time: formData.time,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit booking request. Please try again.');
      }

      setSubmittedInfo({
        name: formData.fullName,
        service: formData.service,
      });
      setFormData(initialFormState);
      setIsSubmitted(true);

      timeoutRef.current = setTimeout(() => {
        setIsSubmitted(false);
        setIsOpen(false);
        timeoutRef.current = null;
      }, 2000);
    } catch (error) {
      setErrorMessage(
        error.message || 'Failed to connect to the booking server. Please try again later.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center backdrop-blur-sm p-4 animate-fade-in-up"
      style={{ animationDuration: '0.25s' }}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl border border-pink-100 text-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close (X) Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-[#F29C8F] hover:bg-pink-50 transition-colors duration-200 focus:outline-none"
        >
          <FiX className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#FDF1F0] flex items-center justify-center text-[#F29C8F]">
              <FiCheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-3xl text-gray-900">
              Appointment Requested!
            </h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
              Thank you, <span className="font-medium text-gray-800">{submittedInfo.name || 'Guest'}</span>. Our Glowora concierge will confirm your <span className="font-medium text-[#F29C8F]">{submittedInfo.service}</span> session shortly.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-6">
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#F29C8F] block mb-1">
                Glowora Concierge
              </span>
              <h2
                id="booking-modal-title"
                className="font-serif text-3xl text-gray-900 tracking-tight"
              >
                Book Appointment
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Reserve your bespoke beauty experience with our specialists.
              </p>
            </div>

            {/* Error Alert */}
            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-medium uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F29C8F] w-4 h-4 pointer-events-none" />
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#F29C8F] focus:ring-2 focus:ring-[#F29C8F]/20 transition-all"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-medium uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F29C8F] w-4 h-4 pointer-events-none" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+94 77 000 0000"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#F29C8F] focus:ring-2 focus:ring-[#F29C8F]/20 transition-all"
                  />
                </div>
              </div>

              {/* Select Service */}
              <div>
                <label
                  htmlFor="service"
                  className="block text-xs font-medium uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Select Service
                </label>
                <div className="relative">
                  <FiScissors className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F29C8F] w-4 h-4 pointer-events-none" />
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:bg-white focus:border-[#F29C8F] focus:ring-2 focus:ring-[#F29C8F]/20 transition-all appearance-none cursor-pointer"
                  >
                    <option value="Hair">Hair</option>
                    <option value="Skin">Skin</option>
                    <option value="Nails">Nails</option>
                    <option value="Bridal">Bridal</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Preferred Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-xs font-medium uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <FiCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F29C8F] w-4 h-4 pointer-events-none" />
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:bg-white focus:border-[#F29C8F] focus:ring-2 focus:ring-[#F29C8F]/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="block text-xs font-medium uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Preferred Time
                  </label>
                  <div className="relative">
                    <FiClock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F29C8F] w-4 h-4 pointer-events-none" />
                    <input
                      id="time"
                      name="time"
                      type="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:bg-white focus:border-[#F29C8F] focus:ring-2 focus:ring-[#F29C8F]/20 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#F29C8F] hover:bg-[#e58779] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] text-white font-semibold text-xs sm:text-sm tracking-widest uppercase py-3.5 rounded-xl shadow-lg shadow-[#F29C8F]/30 hover:shadow-xl transition-all duration-300"
                >
                  {isSubmitting ? 'Sending Request...' : 'Confirm Appointment'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
