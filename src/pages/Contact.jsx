import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import SEO from '../components/SEO';
import { SocialIcon } from '../components/SocialIcons';
import { COMPANY_INFO } from '../data/company';
import { submitContactEnquiry } from '../utils/bookingService';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

export default function Contact() {
  const [sentInfo, setSentInfo] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await submitContactEnquiry(data);
      setSentInfo(response);
      toast.success('Message sent! Thank you for contacting Dlight Travel Mates.');
      reset();
    } catch {
      toast.error('Could not send message right now. Please try WhatsApp or phone.');
    }
  };

  const whatsappDirectHref = buildWhatsAppUrl(
    formatGeneralWhatsAppMessage('Hello Dlight Travel Mates, I have a travel enquiry.')
  );
  const mapsExternalHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    COMPANY_INFO.mapsQuery
  )}`;

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Dlight Travel Mates in Kerala by contact form, phone, email, or WhatsApp for vehicle rental enquiries."
      />

      {/* Header */}
      <section className="bg-charcoal-950 py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-red-400">
            <span className="h-0.5 w-6 bg-brand-red" />
            Get in Touch
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contact Dlight Travel Mates
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-300 sm:text-base">
            Questions about routes, vehicle capacities, bridal car arrangements, or group bookings?
            Reach our Kerala travel desk via message, phone, or WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-charcoal-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charcoal-900">
                  Send Us a Message
                </h2>
                <p className="mt-1.5 text-sm text-charcoal-600">
                  Fill out the form below and our team will reply shortly.
                </p>

                {sentInfo && (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-bold">
                        Message Received ({sentInfo.referenceId})
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-800">
                        Thank you, {sentInfo.payload.name}. We have recorded your message. For
                        immediate assistance, you can also chat with us directly on WhatsApp.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-semibold text-charcoal-800"
                      >
                        Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your name"
                        {...register('name', {
                          required: 'Please enter your name',
                          minLength: { value: 2, message: 'Enter at least 2 characters' },
                        })}
                        className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/50 px-4 py-3 text-sm text-charcoal-900 focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-brand-red">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-sm font-semibold text-charcoal-800"
                      >
                        Phone <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        {...register('phone', {
                          required: 'Phone number is required',
                          validate: (val) => {
                            const digits = val.replace(/\D/g, '');
                            return (
                              (digits.length >= 10 && digits.length <= 15) ||
                              'Enter a valid phone number'
                            );
                          },
                        })}
                        className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/50 px-4 py-3 text-sm text-charcoal-900 focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-brand-red">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-semibold text-charcoal-800"
                      >
                        Email <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        {...register('email', {
                          required: 'Email address is required',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Enter a valid email address',
                          },
                        })}
                        className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/50 px-4 py-3 text-sm text-charcoal-900 focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-brand-red">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block text-sm font-semibold text-charcoal-800"
                      >
                        Subject <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        placeholder="e.g. Munnar 3-day SUV enquiry"
                        {...register('subject', {
                          required: 'Please add a subject',
                        })}
                        className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/50 px-4 py-3 text-sm text-charcoal-900 focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs font-medium text-brand-red">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-semibold text-charcoal-800"
                    >
                      Message <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Write your questions or travel details..."
                      {...register('message', {
                        required: 'Please enter your message',
                        minLength: { value: 10, message: 'Message should be at least 10 characters' },
                      })}
                      className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/50 px-4 py-3 text-sm text-charcoal-900 focus:border-brand-red focus:bg-white focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-brand-red">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Contact</span>
                    </a>
                  </div>
                </form>
              </div>
            </div>

            {/* Contact Details & Map Placeholder */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-xl font-bold text-charcoal-900">
                  Direct Contact Details
                </h2>
                <p className="mt-1 text-xs text-charcoal-500">
                  Replace the placeholder entries below with verified company coordinates in{' '}
                  <code>src/data/company.js</code>.
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                        Phone Number
                      </dt>
                      <dd className="mt-0.5 font-semibold text-charcoal-900">
                        <a href={COMPANY_INFO.phoneHref} className="hover:underline">
                          {COMPANY_INFO.phoneDisplay}
                        </a>
                      </dd>
                      <p className="text-xs text-charcoal-400">Configurable placeholder number</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                        Email Address
                      </dt>
                      <dd className="mt-0.5 break-all font-semibold text-charcoal-900">
                        <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                      <p className="text-xs text-charcoal-400">Placeholder email address</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                        Office Address
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-charcoal-800">
                        {COMPANY_INFO.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                        Business Hours
                      </dt>
                      <dd className="mt-0.5 text-charcoal-800">{COMPANY_INFO.businessHours}</dd>
                    </div>
                  </div>
                </dl>

                {/* Social Links */}
                <div className="mt-6 border-t border-charcoal-100 pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                    Connect With Us
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {COMPANY_INFO.socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-charcoal-200 bg-charcoal-50 px-3.5 py-2 text-xs font-semibold text-charcoal-800 transition hover:border-brand-red hover:text-brand-red"
                      >
                        <SocialIcon name={social.name} className="h-4 w-4" />
                        <span>{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Google Maps Location Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm">
                <div className="relative flex flex-col items-center justify-center bg-charcoal-900 px-6 py-12 text-center text-white">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        'radial-gradient(#ffffff 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white shadow-lg">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="relative mt-4 font-display text-lg font-bold">
                    Google Maps Location Placeholder
                  </h3>
                  <p className="relative mt-1 max-w-xs text-xs text-charcoal-300">
                    Embed your official Google Maps pin for Dlight Travel Mates ({COMPANY_INFO.mapsQuery}) here.
                  </p>
                  <a
                    href={mapsExternalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-5 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-charcoal-900 transition hover:bg-charcoal-100"
                  >
                    <span>Open Kerala Map Region</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
