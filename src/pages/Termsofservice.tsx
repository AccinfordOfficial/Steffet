import React from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import Navigation from "@/components/Navigation";

const Termsofservice = () => (
  <div>
    <TopBar />
    <Navigation />
    <div className="max-w-3xl mx-auto px-4 py-16 text-gray-800 text-white">
      <h1 className="text-4xl font-bold mb-8 text-[#038ee0] !important">Terms of Service</h1>
      <p className="mb-6">
        <strong>Last updated:</strong> June 28, 2025
      </p>
      <p className="mb-6">
        Welcome to Steffett. By accessing or using our website and services, you agree to be bound by these Terms of Service. Please read them carefully.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
      <p className="mb-6">
        By using Steffett’s website or services, you agree to comply with and be legally bound by these Terms. If you do not agree, please do not use our services.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">2. Use of Services</h2>
      <ul className="list-disc pl-6 mb-6">
        <li>You must be at least 16 years old to use our services.</li>
        <li>You agree to provide accurate and complete information when registering or applying for jobs.</li>
        <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
        <li>You agree not to use our services for any unlawful or prohibited purpose.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. User Content</h2>
      <ul className="list-disc pl-6 mb-6">
        <li>You retain ownership of any content you submit, such as resumes or job postings.</li>
        <li>By submitting content, you grant Steffett a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content for the purpose of providing our services.</li>
        <li>You are responsible for ensuring that your content does not violate any laws or third-party rights.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">4. Intellectual Property</h2>
      <p className="mb-6">
        All content and materials on the Steffett website, including logos, text, graphics, and software, are the property of Steffett or its licensors and are protected by copyright and other intellectual property laws.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Disclaimer of Warranties</h2>
      <p className="mb-6">
        Our services are provided "as is" and "as available" without warranties of any kind, either express or implied. We do not guarantee the accuracy, completeness, or reliability of any job listings or content.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Limitation of Liability</h2>
      <p className="mb-6">
        Steffett shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our services.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">7. Termination</h2>
      <p className="mb-6">
        We reserve the right to suspend or terminate your access to our services at any time, without notice, for conduct that we believe violates these Terms or is harmful to other users or Steffett.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">8. Changes to Terms</h2>
      <p className="mb-6">
        We may update these Terms of Service from time to time. Changes will be posted on this page with an updated effective date. Continued use of our services after changes constitutes acceptance of the new terms.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">9. Governing Law</h2>
      <p className="mb-6">
        These Terms are governed by the laws of India. Any disputes arising from these Terms or your use of our services will be subject to the exclusive jurisdiction of the courts in Hyderabad, India.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">10. Contact Us</h2>
      <p>
        If you have any questions about these Terms of Service, please contact us at: <br />
        <a href="mailto:info@steffett.com" className="text-[#038ee0] underline">info@steffett.com</a>
      </p>
    </div>
    <Footer />
  </div>
);

export default Termsofservice;