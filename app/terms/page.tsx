import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service | PearlTech",
  description: "Read the terms and conditions governing your use of PearlTech services.",
}

export default function TermsPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="elementor-container">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last updated: January 1, 2026</p>
          
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground mb-4">
                By accessing or using PearlTech&apos;s services, you agree to be bound by these Terms of Service. 
                If you disagree with any part of the terms, you may not access the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Use License</h2>
              <p className="text-muted-foreground mb-4">
                Permission is granted to temporarily access and use PearlTech&apos;s services for personal 
                or commercial purposes, subject to the restrictions in these terms.
              </p>
              <p className="text-muted-foreground mb-4">You must not:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Modify or copy the materials except as permitted</li>
                <li>Use the materials for any unlawful purpose</li>
                <li>Attempt to reverse engineer any software</li>
                <li>Remove any copyright or proprietary notations</li>
                <li>Transfer the materials to another person</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Service Availability</h2>
              <p className="text-muted-foreground mb-4">
                We strive to provide 99.9% uptime but do not guarantee uninterrupted access to our services. 
                We may modify or discontinue any part of our services with notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Payment Terms</h2>
              <p className="text-muted-foreground mb-4">
                Paid services are billed in advance on a monthly or annual basis. All fees are non-refundable 
                except as required by law or as explicitly stated in these terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground mb-4">
                PearlTech shall not be liable for any indirect, incidental, special, consequential, or 
                punitive damages resulting from your use of or inability to use the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these Terms of Service, please contact us at:<br />
                Email: legal@pearltech.io<br />
                Address: 100 Innovation Drive, San Francisco, CA 94102
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
