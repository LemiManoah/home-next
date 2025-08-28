"use client";

import React, { useState, useEffect } from "react";
import { Instagram, } from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";

interface ContactFormProps {
  success?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ success: initialSuccess }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [processing, setProcessing] = useState(false);
  const [successMessage, setSuccessMessage] = useState(initialSuccess);

  useEffect(() => {
    setSuccessMessage(initialSuccess);

    if (initialSuccess) {
      const timer = setTimeout(() => {
        setSuccessMessage(undefined);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [initialSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});

    try {
      // Example POST to your API route
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setData({ name: "", email: "", phone: "", message: "" });
        setSuccessMessage("Message sent successfully!");
      } else {
        const result = await res.json();
        setErrors(result.errors || {});
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <section className="lg:flex lg:gap-5 py-10 lg:px-20 md:px-10 px-5 text-gray-950">
      {/* Contact Info Section */}
      <div className="lg:w-1/2 lg:pb-0 pb-10">
        <h2 className="text-[38px] font-bold mb-5">
          Contact <span className="text-amber-700">Info</span>
        </h2>
        <p className="pb-5 lg:pr-20 font-light">
          Get in touch with our interior design team in Mbarara. We&apos;re here to transform your spaces
          into beautiful, functional environments.
        </p>

        <div className="space-y-4">
          <div>
            <h4 className="text-lg font-normal">Find Us At:</h4>
            <address className="pt-3 not-italic font-light space-y-1">
              <p>Mbaguta street at central market building, Mbarara, Uganda</p>
              <p>Makhansing street, opposite Kyosiga house</p>
            </address>
          </div>

          <div>
            <h4 className="text-lg font-medium">Email</h4>
            <p className="hover:underline font-light">
              <a href="mailto:modernhomeinteriorsug@gmail.com">
                modernhomeinteriorsug@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h4 className="text-lg font-medium">Contact</h4>
            <p className="font-light">
              <a href="tel:+256775394449">+256 775 394449</a>
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-medium">Follow Us</h4>
            <div className="flex items-center space-x-3 pt-3 text-gray-500">
              <a
                href="https://www.instagram.com/modernhomeinteriors6?igsh=cDd3cWJhamZwdjE5"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/256775394449"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>
              <a
                href="https://www.tiktok.com/@interiorist256?_t=ZM-8yWBvnpTRiy&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors"
              >
                <FaTiktok className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="lg:w-1/2 flex flex-col text-blue-950 py-6 rounded-xl pt-16 lg:px-10 md:px-16 px-5 bg-white lg:pt-7">
        <h2 className="text-xl font-light text-amber-700 mb-6">
          Have Questions? Contact Our Interior Design Team
        </h2>

        {successMessage && (
          <div className="mb-4 text-sm font-medium text-green-600 bg-green-100 border border-green-200 rounded-md p-3">
            {successMessage}
          </div>
        )}

        <form className="space-y-4 w-full" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-gray-600 font-semibold mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={data.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full border border-gray-300 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-gray-600 font-semibold mb-1">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={data.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="w-full border border-gray-300 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-600 font-semibold mb-1">
              Email ID <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full border border-gray-300 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className="block text-gray-600 font-semibold mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={data.message}
              onChange={handleChange}
              placeholder="Tell us about your design needs"
              rows={4}
              className="w-full border border-gray-300 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent"
            ></textarea>
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={processing}
              className="py-2 px-6 hover:text-amber-700 hover:border-amber-700 border-2 hover:bg-gray-50 cursor-pointer bg-amber-700 text-white transition-colors disabled:opacity-50"
            >
              {processing ? "Sending..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
