import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { COMPANY_INFO, KERALA_POPULAR_LOCATIONS } from '../data/company';
import { VEHICLES } from '../data/vehicles';
import {
  hasAutomatedEmailEndpoint,
  isAutomatedEmailDelivery,
  submitBookingEnquiry,
} from '../utils/bookingService';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatBookingEmailText,
  formatBookingWhatsAppMessage,
} from '../utils/whatsapp';

const BOOKING_CATEGORIES = [
  { value: 'Tempo Traveller', label: 'Force Traveller (17 / 19 / 26-Seater)' },
  { value: 'Force Urbania', label: 'Force Urbania' },
  { value: 'MUV', label: 'Toyota Innova (MUV Rental)' },
  { value: 'Bridal Cars', label: 'Bridal Car — Mahindra Thar Roxx' },
];

const TRIP_TYPES = ['One Way', 'Round Trip', 'Multiple Days'];

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export default function BookingForm({ prefill }) {
  const today = getTodayIso();
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  const defaultValues = useMemo(
    () => ({
      fullName: '',
      mobile: '',
      email: '',
      pickupLocation: prefill?.pickupLocation || '',
      destination: prefill?.destination || '',
      pickupDate: prefill?.pickupDate || '',
      pickupTime: prefill?.pickupTime || '09:00',
      returnDate: prefill?.returnDate || '',
      passengers: prefill?.passengers || '4',
      tripType: prefill?.tripType || 'Round Trip',
      vehicleCategory: prefill?.vehicleCategory || 'Tempo Traveller',
      preferredVehicle: prefill?.preferredVehicle || '',
      additionalRequirements: '',
      message: '',
      _honey: '',
    }),
    [prefill]
  );

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
  });

  useEffect(() => {
    if (prefill) {
      reset(defaultValues);
    }
  }, [prefill, defaultValues, reset]);

  const watchedTripType = useWatch({ control, name: 'tripType' });
  const watchedPickupDate = useWatch({ control, name: 'pickupDate' });
  const watchedCategory = useWatch({ control, name: 'vehicleCategory' });

  const matchingVehicles = useMemo(() => {
    return VEHICLES.filter(
      (v) =>
        v.filterCategory === watchedCategory ||
        v.category === watchedCategory ||
        (v.matchCategories && v.matchCategories.includes(watchedCategory))
    );
  }, [watchedCategory]);

  const onSubmit = async (data) => {
    setSubmitError(null);
    try {
      const result = await submitBookingEnquiry(data);
      const isEmailed = isAutomatedEmailDelivery(result.deliveryMethod);
      setSubmissionResult(result);

      if (isEmailed) {
        toast.success('Booking enquiry emailed to Dlight Travel Mates!', {
          description: `Reference ${result.referenceId} sent to ${result.recipientEmail}. You can also forward it on WhatsApp.`,
        });
      } else {
        toast.success('Booking enquiry ready to send!', {
          description: `Reference ${result.referenceId} prepared. Tap WhatsApp or Email below to send it to our team.`,
        });
      }
    } catch (err) {
      const fallbackWhatsApp = buildWhatsAppUrl(formatBookingWhatsAppMessage(data));
      const fallbackEmail = buildMailtoUrl(
        `Booking Enquiry — ${data.vehicleName || data.vehicleId || 'Kerala Trip'}`,
        formatBookingEmailText(data)
      );
      setSubmitError({
        message:
          err?.message || 'Unable to deliver email notification right now.',
        whatsappUrl: fallbackWhatsApp,
        mailtoUrl: fallbackEmail,
      });
      toast.error(
        'Automatic delivery failed. Please send your details via WhatsApp or Email below.'
      );
    }
  };

  if (submissionResult) {
    const { payload, referenceId, recipientEmail, deliveryMethod, mailtoUrl } =
      submissionResult;
    const isEmailed = isAutomatedEmailDelivery(deliveryMethod);
    const whatsappHref = buildWhatsAppUrl(formatBookingWhatsAppMessage(payload));
    const emailHref =
      mailtoUrl ||
      buildMailtoUrl(
        `Booking Enquiry (${referenceId}) — ${payload.vehicleName || 'Kerala Trip'}`,
        formatBookingEmailText(payload, referenceId)
      );

    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card-strong rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col items-start gap-4 border-b border-charcoal-200/70 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-block rounded-md bg-charcoal-100 px-2.5 py-0.5 text-xs font-bold text-charcoal-700">
                Enquiry Reference: {referenceId}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-charcoal-900">
                {isEmailed ? 'Booking Enquiry Sent' : 'Booking Enquiry Ready'}
              </h3>
              <p className="mt-1 text-sm text-charcoal-600">
                {isEmailed ? (
                  <>
                    Thank you, {payload.fullName}. Your enquiry has been emailed to{' '}
                    <strong className="text-charcoal-900">{recipientEmail}</strong>.
                  </>
                ) : (
                  <>
                    Thank you, {payload.fullName}. Your trip details are formatted below — send them
                    to <strong className="text-charcoal-900">{COMPANY_INFO.whatsappDisplay}</strong> on
                    WhatsApp or email <strong className="text-charcoal-900">{recipientEmail}</strong>{' '}
                    in one tap.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Honest Enquiry Disclaimer */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/85 p-4 text-xs leading-relaxed text-amber-900 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong>Enquiry Only:</strong> Submitting this form does not confirm a reservation or
            live vehicle availability. Our travel coordinator will review your itinerary and contact
            you with availability and fare details.
          </p>
        </div>

        {/* Summary Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-charcoal-200/60 bg-white/60 p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
              Customer Details
            </h4>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal-500">Name</dt>
                <dd className="font-semibold text-charcoal-900">{payload.fullName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal-500">Mobile</dt>
                <dd className="font-semibold text-charcoal-900">{payload.mobile}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal-500">Email</dt>
                <dd className="font-semibold text-charcoal-900 break-all">{payload.email}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-charcoal-200/60 bg-white/60 p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
              Trip &amp; Vehicle Details
            </h4>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal-500">Route</dt>
                <dd className="font-semibold text-charcoal-900 text-right">
                  {payload.pickupLocation} &rarr; {payload.destination}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal-500">Schedule</dt>
                <dd className="font-semibold text-charcoal-900 text-right">
                  {payload.pickupDate} ({payload.pickupTime})
                  {payload.returnDate ? ` to ${payload.returnDate}` : ''}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal-500">Trip / Guests</dt>
                <dd className="font-semibold text-charcoal-900">
                  {payload.tripType} &middot; {payload.passengers} Passenger(s)
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal-500">Vehicle</dt>
                <dd className="font-semibold text-charcoal-900 text-right">
                  {payload.vehicleCategory}
                  {payload.preferredVehicle ? ` (${payload.preferredVehicle})` : ''}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {(payload.additionalRequirements || payload.message) && (
          <div className="mt-4 rounded-xl border border-charcoal-200/60 bg-white/60 p-4 text-sm">
            {payload.additionalRequirements && (
              <p className="text-charcoal-700">
                <span className="font-semibold text-charcoal-900">Requirements: </span>
                {payload.additionalRequirements}
              </p>
            )}
            {payload.message && (
              <p className="mt-1 text-charcoal-700">
                <span className="font-semibold text-charcoal-900">Notes: </span>
                {payload.message}
              </p>
            )}
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Send Booking Enquiry via WhatsApp</span>
          </a>

          {!isEmailed && (
            <a
              href={emailHref}
              className="glass-btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" />
              <span>Send via Email</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => {
              setSubmissionResult(null);
              reset(defaultValues);
            }}
            className="glass-btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass-card-strong space-y-8 rounded-2xl p-6 sm:p-8"
    >
      {/* 1. Customer Information */}
      <div>
        <div className="border-b border-charcoal-200/70 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
            Step 01
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-charcoal-900">
            Customer Information
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Full Name <span className="text-brand-red">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              {...register('fullName', {
                required: 'Full name is required',
                minLength: { value: 2, message: 'Enter at least 2 characters' },
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="mobile" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Mobile Number <span className="text-brand-red">*</span>
            </label>
            <input
              id="mobile"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              {...register('mobile', {
                required: 'Mobile number is required',
                validate: (val) => {
                  const digits = val.replace(/\D/g, '');
                  if (digits.length < 10 || digits.length > 15) {
                    return 'Enter a valid 10-to-15 digit mobile number';
                  }
                  return true;
                },
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.mobile && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.mobile.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Email Address <span className="text-brand-red">*</span>
            </label>
            <input
              id="email"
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
        </div>
      </div>

      {/* 2. Travel Information */}
      <div>
        <div className="border-b border-charcoal-200/70 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
            Step 02
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-charcoal-900">
            Travel Information
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="pickupLocation"
              className="mb-1.5 block text-sm font-semibold text-charcoal-800"
            >
              Pickup Location <span className="text-brand-red">*</span>
            </label>
            <input
              id="pickupLocation"
              list="booking-kerala-locations"
              type="text"
              placeholder="e.g. Kochi / Ernakulam"
              {...register('pickupLocation', {
                required: 'Pickup location is required',
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.pickupLocation && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.pickupLocation.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="destination"
              className="mb-1.5 block text-sm font-semibold text-charcoal-800"
            >
              Destination <span className="text-brand-red">*</span>
            </label>
            <input
              id="destination"
              list="booking-kerala-locations"
              type="text"
              placeholder="e.g. Munnar / Wayanad"
              {...register('destination', {
                required: 'Destination is required',
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.destination && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.destination.message}
              </p>
            )}
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Trip Type <span className="text-brand-red">*</span>
            </span>
            <input type="hidden" {...register('tripType', { required: 'Trip type is required' })} />
            <div
              className="grid grid-cols-3 gap-1 rounded-xl border border-charcoal-200/80 bg-white/55 p-1"
              role="radiogroup"
              aria-label="Trip Type"
            >
              {TRIP_TYPES.map((type) => {
                const isSelected = watchedTripType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setValue('tripType', type, { shouldValidate: true })}
                    className={`relative rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors ${
                      isSelected ? 'text-white' : 'text-charcoal-700 hover:text-charcoal-950'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="booking-trip-type-pill"
                        className="absolute inset-0 rounded-lg bg-charcoal-900 shadow-sm"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="pickupDate" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Pickup Date <span className="text-brand-red">*</span>
            </label>
            <input
              id="pickupDate"
              type="date"
              min={today}
              {...register('pickupDate', {
                required: 'Pickup date is required',
                validate: (val) =>
                  val >= today || 'Pickup date cannot be in the past',
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.pickupDate && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.pickupDate.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="pickupTime" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Pickup Time <span className="text-brand-red">*</span>
            </label>
            <input
              id="pickupTime"
              type="time"
              {...register('pickupTime', {
                required: 'Pickup time is required',
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.pickupTime && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.pickupTime.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="returnDate" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Return Date{' '}
              {watchedTripType !== 'One Way' ? (
                <span className="text-brand-red">*</span>
              ) : (
                <span className="text-xs font-normal text-charcoal-400">(Optional)</span>
              )}
            </label>
            <input
              id="returnDate"
              type="date"
              min={watchedPickupDate || today}
              {...register('returnDate', {
                validate: (val) => {
                  if (watchedTripType !== 'One Way' && !val) {
                    return `Return date is required for ${watchedTripType} journeys`;
                  }
                  if (val && watchedPickupDate && val < watchedPickupDate) {
                    return 'Return date cannot be earlier than pickup date';
                  }
                  return true;
                },
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.returnDate && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.returnDate.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="passengers" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Number of Passengers <span className="text-brand-red">*</span>
            </label>
            <input
              id="passengers"
              type="number"
              min={1}
              max={26}
              placeholder="e.g. 4"
              {...register('passengers', {
                required: 'Number of passengers is required',
                min: { value: 1, message: 'Minimum 1 passenger required' },
                max: { value: 26, message: 'Maximum 26 passengers per single vehicle enquiry' },
                validate: (val) =>
                  Number.isInteger(Number(val)) || 'Enter a whole number of passengers',
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
            {errors.passengers && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.passengers.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 3. Vehicle Information */}
      <div>
        <div className="border-b border-charcoal-200/70 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
            Step 03
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-charcoal-900">
            Vehicle Information &amp; Notes
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vehicleCategory"
              className="mb-1.5 block text-sm font-semibold text-charcoal-800"
            >
              Vehicle Category <span className="text-brand-red">*</span>
            </label>
            <select
              id="vehicleCategory"
              {...register('vehicleCategory', {
                required: 'Please choose a vehicle category',
                onChange: () => setValue('preferredVehicle', ''),
              })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            >
              {BOOKING_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            {errors.vehicleCategory && (
              <p className="mt-1.5 text-xs font-medium text-brand-red">
                {errors.vehicleCategory.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="preferredVehicle"
              className="mb-1.5 block text-sm font-semibold text-charcoal-800"
            >
              Preferred Vehicle <span className="text-xs font-normal text-charcoal-400">(Optional)</span>
            </label>
            <select
              id="preferredVehicle"
              {...register('preferredVehicle')}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            >
              <option value="">Any suitable vehicle in this category</option>
              {matchingVehicles.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.name} — {v.seats}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="additionalRequirements"
              className="mb-1.5 block text-sm font-semibold text-charcoal-800"
            >
              Additional Requirements{' '}
              <span className="text-xs font-normal text-charcoal-400">
                (e.g. Roof luggage carrier, bridal floral theme, child seat)
              </span>
            </label>
            <input
              id="additionalRequirements"
              type="text"
              placeholder="Any specific requirements for your trip"
              {...register('additionalRequirements')}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-charcoal-800">
              Message / Itinerary Details
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Share planned stops, sightseeing wishes, or pickup landmarks..."
              {...register('message')}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Submit Row */}
      <input
        type="text"
        {...register('_honey')}
        className="hidden"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {submitError && (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50/90 p-4 text-xs text-red-900 sm:flex-row sm:items-center sm:text-sm">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
            <div>
              <p className="font-bold">Could not send email automatically</p>
              <p className="mt-0.5 text-xs text-red-800">
                {submitError.message} You can send this full itinerary immediately via WhatsApp,
                Email, or call{' '}
                <a href={COMPANY_INFO.phoneHref} className="font-semibold underline">
                  {COMPANY_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={submitError.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send via WhatsApp</span>
            </a>
            {submitError.mailtoUrl && (
              <a
                href={submitError.mailtoUrl}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-charcoal-200 bg-white px-4 py-2.5 text-xs font-semibold text-charcoal-800 shadow-sm transition hover:bg-charcoal-50"
              >
                <Mail className="h-4 w-4" />
                <span>Send via Email</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col justify-between gap-4 border-t border-charcoal-200/70 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-charcoal-500">
          {hasAutomatedEmailEndpoint()
            ? `Your enquiry is emailed directly to ${COMPANY_INFO.email} — no instant payment required.`
            : `Submits directly to ${COMPANY_INFO.email} when email SMTP is active, with instant WhatsApp handover — no instant payment required.`}
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Booking Enquiry</span>
            </>
          )}
        </button>
      </div>

      <datalist id="booking-kerala-locations">
        {KERALA_POPULAR_LOCATIONS.map((loc) => (
          <option key={loc} value={loc} />
        ))}
      </datalist>
    </form>
  );
}
