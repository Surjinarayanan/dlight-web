import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import SEO from '../components/SEO';
import { GoogleMapCard } from '../components/LocationMapSection';
import { ParallaxLayer } from '../components/MotionPrimitives';
import { SocialIcon } from '../components/SocialIcons';
import { COMPANY_INFO } from '../data/company';
import {
  hasAutomatedEmailEndpoint,
  isAutomatedEmailDelivery,
  submitContactEnquiry,
} from '../utils/bookingService';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatContactEmailText,
  formatGeneralWhatsAppMessage,
} from '../utils/whatsapp';

export default function Contact() {
  const [sentInfo, setSentInfo] = useState(null);
  const [submitError, setSubmitError] = useState(null);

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
      _honey: '',
    },
  });

  const onSubmit = async (data) => {
    setSubmitError(null);
    setSentInfo(null);
    try {
      const response = await submitContactEnquiry(data);
      const isEmailed = isAutomatedEmailDelivery(response.deliveryMethod);
      setSentInfo(response);
      if (isEmailed) {
        toast.success('Message emailed to Dlight Travel Mates!');
      } else {
        toast.success('Message prepared — send via Email or WhatsApp below.');
      }
      reset();
    } catch (err) {
      const fallbackMailto = buildMailtoUrl(
        data.subject || 'Travel Enquiry',
        formatContactEmailText(data)
      );
      const fallbackWhatsApp = buildWhatsAppUrl(
        formatGeneralWhatsAppMessage(
          `Hello Dlight Travel Mates, I have an enquiry from ${data.name || 'Website Visitor'} (${data.phone || 'No phone'}): ${data.subject ? `${data.subject} — ` : ''}${data.message || ''}`
        )
      );
      setSubmitError({
        message:
          err?.message || 'Could not send email right now. Please try Email, WhatsApp, or phone.',
        mailtoUrl: fallbackMailto,
        whatsappUrl: fallbackWhatsApp,
      });
      toast.error('Automatic delivery failed. Please send via WhatsApp or Email below.');
    }
  };

  const whatsappDirectHref = buildWhatsAppUrl(
    formatGeneralWhatsAppMessage('Hello Dlight Travel Mates, I have a travel enquiry.')
  );

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Dlight Travel Mates in Kerala by contact form, phone, email, or WhatsApp for vehicle rental enquiries."
      />

      {/* Header */}
      <section className="surface-band-sky border-b border-white/10 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ParallaxLayer range={-12}>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
              <span className="h-0.5 w-6 bg-brand-red" />
              Get in Touch
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-charcoal-950 sm:text-5xl">
              Contact Dlight Travel Mates
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-600 sm:text-base">
              Questions about routes, vehicle capacities, bridal car arrangements, or group bookings?
              Reach our Kerala travel desk via message, phone, or WhatsApp.
            </p>
          </ParallaxLayer>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="glass-card-strong rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charcoal-900">
                  Send Us a Message
                </h2>
                <p className="mt-1.5 text-sm text-charcoal-600">
                  {hasAutomatedEmailEndpoint()
                    ? 'Fill out the form below and our team will reply shortly.'
                    : 'Fill out the form below to prepare your enquiry for instant Email or WhatsApp dispatch.'}
                </p>

                {sentInfo && (() => {
                  const isEmailed = isAutomatedEmailDelivery(sentInfo.deliveryMethod);
                  const prefilledWhatsAppHref = buildWhatsAppUrl(
                    formatGeneralWhatsAppMessage(
                      `Hello Dlight Travel Mates (${sentInfo.referenceId}),\nName: ${sentInfo.payload.name}\nPhone: ${sentInfo.payload.phone}\nSubject: ${sentInfo.payload.subject}\nMessage: ${sentInfo.payload.message}`
                    )
                  );

                  return (
                    <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-500/12 p-4 text-sm text-emerald-100">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                        <div className="flex-1">
                          <p className="font-bold text-white">
                            {isEmailed
                              ? `Message Sent (${sentInfo.referenceId})`
                              : `Message Ready to Send (${sentInfo.referenceId})`}
                          </p>
                          <p className="mt-0.5 text-xs text-emerald-200/90">
                            {isEmailed ? (
                              <>
                                Thank you, {sentInfo.payload.name}. Your message has been emailed to{' '}
                                <strong>{sentInfo.recipientEmail}</strong>. For immediate
                                assistance, you can also chat with us directly on WhatsApp.
                              </>
                            ) : (
                              <>
                                Thank you, {sentInfo.payload.name}. Tap below to open your message
                                in your email app to <strong>{sentInfo.recipientEmail}</strong> or
                                send it directly via WhatsApp.
                              </>
                            )}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {!isEmailed && (
                              <a
                                href={sentInfo.mailtoUrl}
                                className="glass-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                              >
                                <Mail className="h-3.5 w-3.5" />
                                <span>Open in Email App</span>
                              </a>
                            )}
                            <a
                              href={prefilledWhatsAppHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Send via WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {submitError && (
                  <div className="mt-5 rounded-xl border border-rose-400/35 bg-rose-500/12 p-4 text-sm text-rose-100">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                      <div className="flex-1">
                        <p className="font-bold text-white">Email delivery failed</p>
                        <p className="mt-0.5 text-xs text-rose-200/90">
                          {submitError.message} Please reach us directly using WhatsApp, Email, or
                          call{' '}
                          <a href={COMPANY_INFO.phoneHref} className="font-semibold underline">
                            {COMPANY_INFO.phoneDisplay}
                          </a>
                          .
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={submitError.whatsappUrl || whatsappDirectHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Send via WhatsApp</span>
                          </a>
                          {submitError.mailtoUrl && (
                            <a
                              href={submitError.mailtoUrl}
                              className="glass-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open in Email App</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
                  <input
                    type="text"
                    {...register('_honey')}
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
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
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm"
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
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm"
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
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm"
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
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm"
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
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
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
                      className="cta-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-red-dark disabled:opacity-60"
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

            {/* Contact Details & Live Map View */}
            <div className="lg:col-span-5">
              <ParallaxLayer range={16} desktopOnly>
                <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-charcoal-900">
                  Direct Contact Details
                </h2>
                <p className="mt-1 text-xs text-charcoal-500">
                  Reach our Mangattunirapu, Kaduthuruthy dispatch desk directly by phone, email, or
                  WhatsApp.
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                        Phone Numbers
                      </dt>
                      <dd className="mt-1 space-y-1 font-semibold text-charcoal-900">
                        {COMPANY_INFO.phones.map((phone) => (
                          <div key={phone.href}>
                            <a
                              href={phone.href}
                              className="tabular-nums hover:text-brand-red hover:underline"
                            >
                              {phone.display}
                            </a>
                          </div>
                        ))}
                      </dd>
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
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="hover:text-brand-red hover:underline"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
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
                      <dd className="mt-0.5 leading-relaxed text-charcoal-700">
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
                      <dd className="mt-0.5 text-charcoal-700">{COMPANY_INFO.businessHours}</dd>
                    </div>
                  </div>
                </dl>

                {/* Social Links */}
                <div className="mt-6 border-t border-charcoal-200/70 pt-5">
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
                        className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold hover:border-brand-red hover:text-brand-red"
                      >
                        <SocialIcon name={social.name} className="h-4 w-4" />
                        <span>{social.handle ? `${social.name} (${social.handle})` : social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Google Maps Location View */}
              <GoogleMapCard heightClass="h-[300px]" />
                </div>
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
