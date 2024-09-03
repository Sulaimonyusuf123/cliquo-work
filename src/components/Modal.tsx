"use client";

import { useState } from "react";
import axios from 'axios';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    setSuccessMessage("");
    setErrorMessage("");

    if (!email) {
      setEmailError("Email is required.");
      return;
    }

    try {
      setIsSubmitting(true);
      await sendEmail({ email, name });
      await createContact({ email, name }); 
      setSuccessMessage("Email sent and contact created successfully!");
      setEmail("");
      setName("");
    } catch (error) {
      setErrorMessage("Failed to send email or create contact. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-white/10 backdrop-blur border border-white/15"></div>
      <div className="relative bg-gray-900 border border-gray-800 p-6 rounded-xl shadow-lg w-full max-w-sm">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white/50 hover:text-white"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold text-center mb-4">
          Join Our Waitlist
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Name (Optional)
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-700 rounded-lg bg-gray-800 text-white"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-700 rounded-lg bg-gray-800 text-white"
              placeholder="Enter your email"
              required
            />
            {emailError && (
              <p className="mt-2 text-sm text-red-500">{emailError}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-secondary rounded-lg font-semibold text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Submit"}
          </button>
          {successMessage && (
            <p className="mt-2 text-sm text-green-500">{successMessage}</p>
          )}
          {errorMessage && (
            <p className="mt-2 text-sm text-red-500">{errorMessage}</p>
          )}
        </form>
      </div>
    </div>
  );
};

// Email sending function
async function sendEmail({ email, name }: { email: string; name: string }) {
  const apiKey = process.env.NEXT_PUBLIC_BREVO_API_KEY;

  const data = {
    to: [
      {
        email,
        name,
      },
    ],
    templateId: 6,
    headers: {
      "X-Mailin-custom": "custom_header_1:custom_value_1|custom_header_2:custom_value_2|custom_header_3:custom_value_3",
      charset: "iso-8859-1",
    },
  };

  try {
    const response = await axios.post('https://api.brevo.com/v3/smtp/email', data, {
      headers: {
        'accept': 'application/json',
        'api-key': apiKey!,
        'content-type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to send email');
  }
}

// Contact creation function
async function createContact({ email, name }: { email: string; name?: string }) {
  const apiKey = process.env.NEXT_PUBLIC_BREVO_API_KEY;

  const data = {
    listIds: [6], 
    updateEnabled: false,
    email,
    attributes: {
      FNAME: name
    },
  };

  console.log(data);

  try {
    const response = await axios.post('https://api.brevo.com/v3/contacts', data, {
      headers: {
        'accept': 'application/json',
        'api-key': apiKey!,
        'content-type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to create contact');
  }
}
