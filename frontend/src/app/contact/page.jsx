'use client';

import { useState, useEffect } from 'react';
import apiService from '@/services/api';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    // for contact data you send in the database
    const [contactData, setContactData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let isMounted = true;
        const loadContacts = async () => {
            try {
                setLoading(true);
                setError('');
                const res = await apiService.getContacts({ limit: 50 });
                if (isMounted) {
                    setContactData(res.data || []);
                }
            } catch (err) {
                if (isMounted) setError(err.message || 'Failed to load contact messages');
            } finally {
                if (isMounted) setLoading(false);
            }
        };
        loadContacts();
        return () => { isMounted = false; };
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate form data
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            alert("Please fill in all fields");
            return;
        }

        // Validate email format
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(formData.email)) {
            alert("Please enter a valid email address");
            return;
        }

        // Validate message length
        if (formData.message.length < 10) {
            alert("Message must be at least 10 characters long");
            return;
        }

        try {
            // formdata is submitContact function through parameter
            const response = await apiService.submitContact(formData);

            alert("Message sent successfully");
            setContactData(prev => [response.data, ...prev]);
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });
        } catch (error) {
            console.log("Error submitting form:", error);
            alert("Message failed to send");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h1>
                    <p className="text-lg text-gray-600">We'd love to hear from you. Get in touch with any questions or concerns.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white rounded-lg shadow-md p-8">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject
                                </label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="" className="text-black">Select a subject</option>
                                    <option value="adoption" >Pet Adoption Inquiry</option>
                                    <option value="support">Technical Support</option>
                                    <option value="partnership">Partnership Opportunity</option>
                                    <option value="feedback">Feedback</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Tell us how we can help you..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors duration-200 font-semibold"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-8">
                        {/* Contact Details */}
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Get in Touch</h2>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                                        <span className="text-blue-600 text-xl">📧</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-800">Email</h3>
                                        <p className="text-gray-600">info@petadopt.com</p>
                                        <p className="text-gray-600">support@petadopt.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-green-100 p-3 rounded-full mr-4">
                                        <span className="text-green-600 text-xl">📞</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-800">Phone</h3>
                                        <p className="text-gray-600">+1 (555) 123-4567</p>
                                        <p className="text-gray-600">Mon-Fri: 9AM-6PM EST</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-purple-100 p-3 rounded-full mr-4">
                                        <span className="text-purple-600 text-xl">📍</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-800">Address</h3>
                                        <p className="text-gray-600">123 Pet Street</p>
                                        <p className="text-gray-600">Animal City, AC 12345</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FAQ Section */}
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Frequently Asked Questions</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-2">How do I adopt a pet?</h3>
                                    <p className="text-gray-600 text-sm">
                                        Browse our available pets, contact the current caregiver, arrange a meeting, and complete the adoption process.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-2">What are the adoption fees?</h3>
                                    <p className="text-gray-600 text-sm">
                                        Adoption fees vary by pet and typically range from $50-$300, covering vaccinations, health checks, and care.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-2">Can I return a pet if it doesn't work out?</h3>
                                    <p className="text-gray-600 text-sm">
                                        Yes, we have a 30-day trial period. If the pet isn't a good fit, we'll help find them a new home.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Contact Form Data</h2>
                            <div className="space-y-4">
                                {contactData.length === 0 ? (
                                    <p className="text-gray-500">No submissions yet. Fill the form to send us a message.</p>
                                ) : (
                                    contactData.map((contact, index) => (
                                        <div key={contact._id || index} className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h3 className="text-lg font-semibold text-gray-800">Name: {contact.name}</h3>
                                                    <p className="text-sm text-gray-600">{contact.email}</p>
                                                </div>
                                                <span className="text-xs text-gray-500">
                                                    {contact.createdAt ? new Date(contact.createdAt).toLocaleString() : ''}
                                                </span>
                                            </div>
                                            <div className="mt-2">
                                                <p className="text-sm text-gray-700"><span className="font-medium">Subject:</span> {contact.subject}</p>
                                                <p className="mt-2 text-gray-800 whitespace-pre-wrap">{contact.message}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;