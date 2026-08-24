import { Metadata } from 'next';
import { ContactFormClient } from './ContactFormClient';

export const metadata: Metadata = {
  title: 'Contact | Portfolio',
  description: 'Get in touch for collaborations, freelance work, or just to say hello.',
};

export default function ContactPage() {
  return (
    <div className="container section">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="section-title">Get in Touch</h1>
        <p className="section-subtitle">
          Have a project in mind? Want to collaborate? Or just want to say hi? 
          I'd love to hear from you. Send me a message and I'll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="space-y-8">
          <div className="flex items-start gap-4 p-6 card">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Email</h3>
              <p className="text-slate-600 dark:text-slate-400 mt-1">hello@example.com</p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">Usually reply within 24 hours</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 card">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Availability</h3>
              <p className="text-slate-600 dark:text-slate-400 mt-1">Open for freelance</p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">Available for new projects</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 card">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Location</h3>
              <p className="text-slate-600 dark:text-slate-400 mt-1">Remote / Worldwide</p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">Flexible time zones</p>
            </div>
          </div>
        </div>

        <div className="card p-6 lg:p-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send a Message</h2>
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}