import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address (for example, name@example.com).');
      return;
    }

    setError('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#da6c81]"
    >
      <div className="max-w-[740px] mx-auto px-4 sm:px-6">
        <div className="bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm px-6 sm:px-12 py-12 sm:py-14 text-center">
          <p className="text-[12.5px] font-semibold tracking-[0.12em] uppercase text-[#bf2b54] mb-3">
            Newsletter
          </p>
          <h2
            id="newsletter-heading"
            className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] text-[#360a18]"
          >
            A Little Beauty in Your Inbox.
          </h2>
          <p className="mt-3.5 text-[15px] leading-[1.68] text-[#5d2638] max-w-[46ch] mx-auto">
            Receive gentle skincare notes, seasonal launches, and early previews of upcoming BLUSHE edits.
          </p>

          {submittedEmail ? (
            <div
              role="status"
              className="mt-8 bg-[#faf2e2] border border-[#bf2b54]/35 rounded-sm px-6 py-5 text-left sm:text-center animate-slide-up"
            >
              <div className="inline-flex items-center gap-2 text-[#360a18] font-medium text-[15px]">
                <CheckCircle2 className="w-5 h-5 text-[#bf2b54] stroke-[1.75] shrink-0" aria-hidden="true" />
                <span>Thank you for joining the list.</span>
              </div>
              <p className="mt-1.5 text-[13.5px] text-[#5d2638] leading-relaxed">
                Your preference for <span className="font-medium text-[#360a18]">{submittedEmail}</span> has been noted in this static preview. No external email was sent.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedEmail(null)}
                className="mt-3 text-[12.5px] font-semibold text-[#bf2b54] hover:text-[#971d3f] underline underline-offset-4 cursor-pointer"
              >
                Use another email address
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-[540px] mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                  className={`flex-1 bg-[#faf2e2] border px-4 py-3.5 text-[14.5px] text-[#360a18] placeholder:text-[#5d2638]/65 focus:outline-none transition-colors ${
                    error ? 'border-[#bf2b54]' : 'border-[#d6c2a0] focus:border-[#bf2b54]'
                  }`}
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#bf2b54] text-[#f5e9d0] text-[13.5px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-2.5 text-[13px] font-medium text-[#bf2b54] text-left"
                >
                  {error}
                </p>
              )}
              <p className="mt-3 text-[12px] text-[#5d2638]">
                Frontend preview only — submitting validates your email locally without sending external messages.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
