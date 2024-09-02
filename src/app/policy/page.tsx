import { FC } from "react";

const PrivacyPolicy: FC = () => {
  return (
    <div className="bg-gray-100 text-gray-800 p-6 md:p-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Privacy Policy for Cliquo App</h1>
        <p className="text-lg">Last updated: {new Date().toLocaleDateString()} </p>
      </header>

      <main className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
          <p>
            Welcome to Cliquo. We value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform, including the negotiation platform, contract proposals, and in-app messaging services. By accessing or using Cliquo, you agree to this Privacy Policy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
          <p>When you use our Cliquo App, we may collect the following types of information:</p>

          <h3 className="text-xl font-semibold mt-4">Personal Information</h3>
          <p>We may collect personal information that you provide to us directly, such as:</p>
          <ul className="list-disc list-inside ml-6">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company name</li>
            <li>Payment information</li>
          </ul>

          <h3 className="text-xl font-semibold mt-4">Usage Data</h3>
          <p>
            We collect information that your browser sends whenever you visit our platform (&quot;Usage Data&quot;). This may include details such as your IP address, browser type, browser version, the pages you visit, the time and date of your visit, and diagnostic data.
          </p>

          <h3 className="text-xl font-semibold mt-4">Cookies and Tracking Technologies</h3>
          <p>
            We use cookies and similar tracking technologies to track your activity on our platform. Cookies are small data files with a unique identifier. You can instruct your browser to refuse cookies or indicate when a cookie is being sent.
          </p>

          <h3 className="text-xl font-semibold mt-4">User Content</h3>
          <p>
            We may collect any content you provide while using our Cliquo App, such as messages, posts, or uploaded content.
          </p>

          <h3 className="text-xl font-semibold mt-4">Device Information</h3>
          <p>
            We may collect information about your device, such as device type, operating system, and device ID.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
          <p>We use your information to provide and improve our Cliquo App. Specifically, we may use your information to:</p>
          <ul className="list-disc list-inside ml-6">
            <li>Create and maintain your account</li>
            <li>Allow communication between users, influencers, and startups</li>
            <li>Provide customer support</li>
            <li>Personalize your experience</li>
            <li>Analyze usage patterns to improve our app</li>
            <li>Send updates and promotional messages</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">How We Share Your Information</h2>
          <p>We may share your information with third parties for the following purposes:</p>
          <ul className="list-disc list-inside ml-6">
            <li>Service providers (e.g., hosting and customer support)</li>
            <li>Legal compliance or protection of rights</li>
            <li>Business transactions (e.g., mergers or sales)</li>
            <li>Partnerships and collaborations with startups and influencers</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Security</h2>
          <p>
            We take reasonable measures to protect your information from unauthorized access, use, and disclosure. However, no method of transmission over the Internet or electronic storage is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>
          <p>
            We retain your information as long as necessary to provide our Cliquo App and comply with legal obligations.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Your Choices</h2>
          <p>
            You can control how we use your information by adjusting your settings in the Cliquo App. You can also request that we delete your information by contacting us at the email below.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or our Cliquo App, please contact us at support@cliquohq.com.
          </p>
        </section>
      </main>

      <footer className="mt-8">
        <p className="text-sm text-gray-600">
          If you have any questions about this Privacy Policy, please contact us at support@cliquohq.com.
        </p>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
