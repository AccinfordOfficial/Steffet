import React from "react";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

const Privacypolicy = () => (
    <div>
    <TopBar/>
    <Navigation />
  <div className="max-w-3xl mx-auto px-4 py-16 text-gray-800 text-white">
    <h1 className="text-4xl font-bold mb-8 text-[#038ee0]">Privacy Policy</h1>
    <p className="mb-6">
      <strong>Last updated:</strong> June 28, 2025
    </p>
    <p className="mb-6">
      Steffett ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
    <ul className="list-disc pl-6 mb-6">
      <li>
        <strong>Personal Information:</strong> Name, email address, phone number, resume, and other information you provide when registering or applying for jobs.
      </li>
      <li>
        <strong>Usage Data:</strong> Information about how you use our website, including IP address, browser type, device information, pages visited, and referring URLs.
      </li>
      <li>
        <strong>Cookies & Tracking:</strong> We use cookies and similar tracking technologies to enhance your experience and analyze site usage.
      </li>
    </ul>

    <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
    <ul className="list-disc pl-6 mb-6">
      <li>To provide and improve our job consulting services.</li>
      <li>To communicate with you about jobs, updates, and support.</li>
      <li>To match you with relevant job opportunities and employers.</li>
      <li>To personalize your experience on our platform.</li>
      <li>To comply with legal obligations and protect our rights.</li>
    </ul>

    <h2 className="text-2xl font-semibold mt-8 mb-4">3. Sharing Your Information</h2>
    <ul className="list-disc pl-6 mb-6">
      <li>
        With employers and recruiters for job matching purposes.
      </li>
      <li>
        With service providers who help us operate our website and services.
      </li>
      <li>
        When required by law or to protect our rights and safety.
      </li>
      <li>
        With your consent or at your direction.
      </li>
    </ul>

    <h2 className="text-2xl font-semibold mt-8 mb-4">4. Data Security</h2>
    <p className="mb-6">
      We implement reasonable security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-4">5. Your Choices</h2>
    <ul className="list-disc pl-6 mb-6">
      <li>
        You may update or correct your account information at any time.
      </li>
      <li>
        You can opt out of marketing communications by following the unsubscribe instructions in our emails.
      </li>
      <li>
        You may request deletion of your account by contacting us.
      </li>
    </ul>

    <h2 className="text-2xl font-semibold mt-8 mb-4">6. Third-Party Links</h2>
    <p className="mb-6">
      Our website may contain links to third-party sites. We are not responsible for the privacy practices or content of those sites.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-4">7. Children's Privacy</h2>
    <p className="mb-6">
      Our services are not intended for children under 16. We do not knowingly collect personal information from children under 16.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-4">8. Changes to This Policy</h2>
    <p className="mb-6">
      We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact Us</h2>
    <p>
      If you have any questions about this Privacy Policy, please contact us at: <br />
      <a href="mailto:info@steffett.com" className="text-[#038ee0] underline">info@steffett.com</a>
    </p>
  </div>
  <Footer />
  </div>
);

export default Privacypolicy;