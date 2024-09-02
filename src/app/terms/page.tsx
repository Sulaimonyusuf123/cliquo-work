import { FC } from "react";

const TermsOfUse: FC = () => {
  return (
    <div className="bg-gray-100 text-gray-800 p-6 md:p-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">
          Terms and Conditions for Users for Cliquo
        </h1>
        <p className="text-lg">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </header>

      <main className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Acceptance of Terms</h2>
          <p>
            By accessing or using the Cliquo platform, you agree to comply with
            and be bound by these Terms and Conditions. Please read them
            carefully.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Eligibility</h2>
          <p>
            To use Cliquo, you must be at least 18 years old and have the legal
            capacity to enter into a binding agreement. By using the platform,
            you represent and warrant that you meet these requirements.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">User Accounts</h2>
          <ul className="list-disc list-inside ml-6">
            <li>
              <strong>Registration:</strong> To access certain features, you
              must register and create an account. You agree to provide
              accurate, complete, and current information during the
              registration process.
            </li>
            <li>
              <strong>Account Security:</strong> You are responsible for
              maintaining the confidentiality of your account credentials and
              for all activities that occur under your account. Notify us
              immediately of any unauthorized use of your account.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Use of the Platform</h2>
          <p>
            <strong>Permitted Use:</strong> You may use Cliquo for lawful
            purposes and in accordance with these terms.
          </p>
          <p>
            <strong>Prohibited Use:</strong> You agree not to:
          </p>
          <ul className="list-disc list-inside ml-6">
            <li>Use the platform for any illegal or unauthorized purpose.</li>
            <li>Interfere with or disrupt the platform or its servers.</li>
            <li>
              Impersonate any person or entity or falsely state or misrepresent
              your affiliation with a person or entity.
            </li>
            <li>
              Upload, post, or transmit any content that infringes on the rights
              of others or is harmful, threatening, abusive, defamatory, or
              otherwise objectionable.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Negotiation Platform and Contract Proposals
          </h2>
          <ul className="list-disc list-inside ml-6">
            <li>
              <strong>Negotiations:</strong> Cliquo offers tools for influencers
              and startups to negotiate terms of collaboration. All negotiations
              and resulting agreements are solely between the parties involved.
              Cliquo is not responsible for the performance or non-performance
              of any party under these agreements.
            </li>
            <li>
              <strong>Contracts:</strong> You acknowledge that Cliquo provides a
              platform for proposing and accepting contracts, but it does not
              act as a legal advisor. You are encouraged to seek legal advice
              before entering into any contract.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">In-App Messaging</h2>
          <p>
            Cliquo provides in-app messaging to facilitate communication between
            users. You agree to use this feature responsibly and in accordance
            with these terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Content and Intellectual Property
          </h2>
          <ul className="list-disc list-inside ml-6">
            <li>
              <strong>User Content:</strong> You retain ownership of any content
              you post on Cliquo. By posting content, you grant Cliquo a
              non-exclusive, worldwide, royalty-free license to use, display,
              reproduce, and distribute your content on the platform.
            </li>
            <li>
              <strong>Cliquo Content:</strong> All content provided by Cliquo,
              including text, graphics, logos, and software, is the property of
              Cliquo and is protected by intellectual property laws.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Fees and Payments</h2>
          <ul className="list-disc list-inside ml-6">
            <li>
              <strong>Pricing:</strong> Cliquo offers competitive pricing for
              its services. Details of fees and payment terms are provided on
              the platform.
            </li>
            <li>
              <strong>Payment Terms:</strong> You agree to pay all fees
              associated with your use of the platform in accordance with the
              terms set forth at the time of purchase.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Terms of Use for Startups</h2>
          <h3 className="text-xl font-semibold mb-2">Account Creation & Responsibilities</h3>
          <p>
            Startups must provide accurate business information during registration and ensure the confidentiality of their account credentials. They are responsible for using the platform for lawful and honest purposes.
          </p>

          <h3 className="text-xl font-semibold mb-2">Collaboration with Influencers</h3>
          <p>
            Startups may send contract proposals and negotiate terms directly with influencers. It is the Startup's responsibility to ensure compliance with agreed terms, including timely payments and adherence to relevant laws.
          </p>

          <h3 className="text-xl font-semibold mb-2">Content Ownership & Usage</h3>
          <p>
            Startups retain ownership of any content they create or share on Cliquo. However, by using the platform, they grant Cliquo a license to use their content for promotional purposes within the app.
          </p>

          <h3 className="text-xl font-semibold mb-2">Termination & Suspension</h3>
          <p>
            Cliquo reserves the right to suspend or terminate a Startup's account for violations of these Terms or engagement in prohibited activities.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Terms of Use for Influencers</h2>
          <h3 className="text-xl font-semibold mb-2">Account Creation & Responsibilities</h3>
          <p>
            Influencers must provide accurate personal or business information during registration and are responsible for maintaining the security of their account.
          </p>

          <h3 className="text-xl font-semibold mb-2">Collaboration with Startups</h3>
          <p>
            Influencers are free to negotiate with Startups regarding contract terms, deliverables, and payment. They are responsible for fulfilling the agreed services as per the contract terms.
          </p>

          <h3 className="text-xl font-semibold mb-2">Content Ownership & Usage</h3>
          <p>
            Influencers retain ownership of their created content but grant the respective Startup limited rights to use the content for agreed-upon promotional purposes. Payments will be facilitated through the platform as per the negotiated contract.
          </p>

          <h3 className="text-xl font-semibold mb-2">Termination & Suspension</h3>
          <p>
            Cliquo may suspend or terminate an Influencer's account for failure to fulfill contract obligations or violations of these Terms of Use.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">General Terms for All Users</h2>
          <p>
            By using the Cliquo platform, you agree to follow these terms, ensure the accuracy of the information provided, and not engage in fraudulent activities.
          </p>

          <p>
            Cliquo reserves the right to update these Terms of Use at any time, and we encourage you to review them periodically. If you have any questions or concerns regarding these terms, please contact us at [Your Contact Information].
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold mb-4">Termination</h2>
          <p>
            Cliquo reserves the right to suspend or terminate your account and
            access to the platform at its sole discretion, without notice, for
            conduct that it believes violates these terms or is harmful to other
            users of the platform, Cliquo, or third parties, or for any other
            reason.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Limitation of Liability
          </h2>
          <p>
            Cliquo is provided "as is" and "as available." To the maximum extent
            permitted by law, Cliquo disclaims all warranties, express or
            implied, including the implied warranties of merchantability,
            fitness for a particular purpose, and non-infringement. Cliquo does
            not guarantee that the platform will be error-free, secure, or
            available at all times.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless Cliquo, its
            officers, directors, employees, and agents from and against any
            claims, liabilities, damages, losses, and expenses arising out of or
            in any way connected with your use of the platform, your violation
            of these terms, or your violation of any rights of another.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
          <p>
            These terms are governed by and construed in accordance with the
            laws of Nigeria, without regard to its conflict of law
            principles. You agree to submit to the exclusive jurisdiction of the
            courts located in Nigeria to resolve any dispute
            arising out of these terms or the use of the platform.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Changes to Terms</h2>
          <p>
            Cliquo reserves the right to modify these terms at any time. We will
            notify you of any changes by posting the new terms on the platform.
            Your continued use of the platform after such changes constitutes
            your acceptance of the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          <p>
            If you have any questions about these Terms and Conditions, please
            contact us at <span>support@cliquohq.com</span>.
          </p>
        </section>
      </main>
    </div>
  );
};

export default TermsOfUse;
