"use client";

import React, { useEffect, useMemo, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ROOM_RATES = {
  "deluxe-queen": 1200,
  "executive-king": 1800,
  "luxury-suite": 2500,
} as const;

const SERVICE_RATES = {
  "Accommodation Only": 0,
  "Cape Town Tour": 1200,
  "Wine Tour": 1500,
  "Airport Transfer": 500,
  "Accommodation + Tour Package": 2300,
} as const;

const formatDateValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [data, setData] = useState<Record<string, any>>({
    roomId: "deluxe-queen",
    guestName: "",
    email: "",
    phone: "",
    extras: {
      breakfast: false,
      airport: false,
    },
    service: "Accommodation Only",
    guests: 2,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedRoom = params.get("room");
    if (selectedRoom && ROOM_RATES[selectedRoom as keyof typeof ROOM_RATES]) {
      setData((prev) => ({ ...prev, roomId: selectedRoom }));
    }
  }, []);

  const next = () => setStep((current) => Math.min(4, current + 1));
  const prev = () => setStep((current) => Math.max(1, current - 1));

  const nights = useMemo(() => {
    if (!startDate || !endDate) return 1;
    const difference = endDate.getTime() - startDate.getTime();
    return Math.max(1, Math.ceil(difference / (1000 * 60 * 60 * 24)));
  }, [startDate, endDate]);

  const roomRate = ROOM_RATES[data.roomId as keyof typeof ROOM_RATES] ?? 1200;
  const accommodationTotal = roomRate * nights;
  const extrasTotal =
    (data.extras?.breakfast ? 150 * nights : 0) +
    (data.extras?.airport ? 500 : 0);
  const serviceTotal = SERVICE_RATES[data.service as keyof typeof SERVICE_RATES] ?? 0;
  const total = accommodationTotal + extrasTotal + serviceTotal;

  const updateDateField = (key: "checkIn" | "checkOut", value: Date | null) => {
    setData((prev) => ({
      ...prev,
      [key]: value ? formatDateValue(value) : "",
    }));
  };

  const handleSubmit = async () => {
    if (loading) return;

    if (!data.roomId || !data.checkIn || !data.checkOut || !data.guestName || !data.email || !data.phone) {
      setError("Please complete all required booking details before continuing.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(String(data.email).trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!Number.isFinite(total) || total <= 0) {
      setError("Please select valid dates and room details before checking out.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const bookingPayload = {
        ...data,
        amount: Number(total.toFixed(2)),
        guests: Number(data.guests || 1),
        extras: data.extras ?? {},
        service: data.service ?? "Accommodation Only",
      };

      const bookingResponse = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingPayload),
      });

      const bookingResult = await bookingResponse.json();

      if (!bookingResponse.ok || !bookingResult?.success) {
        throw new Error(bookingResult?.error || "Booking could not be saved.");
      }

      const paymentResponse = await fetch("/api/payfast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(total.toFixed(2)),
          item_name: "Hideaway Haven Booking",
          bookingId: bookingResult.bookingId,
        }),
      });

      const paymentResult = await paymentResponse.json();

      if (!paymentResponse.ok || !paymentResult?.success || !paymentResult?.redirect) {
        throw new Error(paymentResult?.error || "Payment could not be started.");
      }

      window.location.href = paymentResult.redirect;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Booking error";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Booking</h1>
      <div className="mt-6 bg-white p-6 rounded shadow">
        <div className="mb-6 font-medium text-gray-700">Step {step} of 4</div>

        {step === 1 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Choose dates</label>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <DatePicker
                selected={startDate}
                onChange={(date) => {
                  setStartDate(date);
                  updateDateField("checkIn", date);
                }}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                placeholderText="Check-in"
                className="w-full border border-gray-300 p-3 rounded"
              />
              <DatePicker
                selected={endDate}
                onChange={(date) => {
                  setEndDate(date);
                  updateDateField("checkOut", date);
                }}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate ?? undefined}
                placeholderText="Check-out"
                className="w-full border border-gray-300 p-3 rounded"
              />
            </div>
            <button
              onClick={next}
              disabled={!startDate || !endDate}
              className="mt-6 px-4 py-2 bg-haven text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Choose room</label>
            <select
              value={data.roomId}
              className="block w-full border border-gray-300 p-3 rounded mt-2"
              onChange={(event) => setData((prev) => ({ ...prev, roomId: event.target.value }))}
            >
              <option value="deluxe-queen">Deluxe Queen Room</option>
              <option value="executive-king">Executive King Room</option>
              <option value="luxury-suite">Luxury Suite</option>
            </select>

            <div className="mt-4 flex gap-3">
              <button onClick={prev} className="px-4 py-2 bg-gray-200 rounded">Back</button>
              <button onClick={next} className="px-4 py-2 bg-haven text-white rounded">Next</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Guest name</label>
                <input
                  value={data.guestName || ""}
                  className="block w-full border border-gray-300 p-3 rounded mt-2"
                  onChange={(event) => setData((prev) => ({ ...prev, guestName: event.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={data.email || ""}
                  className="block w-full border border-gray-300 p-3 rounded mt-2"
                  onChange={(event) => setData((prev) => ({ ...prev, email: event.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  value={data.phone || ""}
                  className="block w-full border border-gray-300 p-3 rounded mt-2"
                  onChange={(event) => setData((prev) => ({ ...prev, phone: event.target.value }))}
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={prev} className="px-4 py-2 bg-gray-200 rounded">Back</button>
              <button onClick={next} className="px-4 py-2 bg-haven text-white rounded">Next</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-gray-700">Extras</p>
                <label className="mt-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(data.extras?.breakfast)}
                    onChange={(event) =>
                      setData((prev) => ({
                        ...prev,
                        extras: {
                          ...prev.extras,
                          breakfast: event.target.checked,
                        },
                      }))
                    }
                  />
                  Breakfast package (R150/night)
                </label>

                <label className="mt-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(data.extras?.airport)}
                    onChange={(event) =>
                      setData((prev) => ({
                        ...prev,
                        extras: {
                          ...prev.extras,
                          airport: event.target.checked,
                        },
                      }))
                    }
                  />
                  Airport transfer (R500)
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Service required</label>
                <select
                  value={data.service || "Accommodation Only"}
                  className="block w-full border border-gray-300 p-3 rounded mt-2"
                  onChange={(event) => setData((prev) => ({ ...prev, service: event.target.value }))}
                >
                  <option value="Accommodation Only">Accommodation Only</option>
                  <option value="Cape Town Tour">Cape Town Tour</option>
                  <option value="Wine Tour">Wine Tour</option>
                  <option value="Airport Transfer">Airport Transfer</option>
                  <option value="Accommodation + Tour Package">Accommodation + Tour Package</option>
                </select>
              </div>
            </div>

            <div className="mt-8 rounded bg-yellow-50 p-4">
              <h3 className="text-xl font-bold text-gray-800">Booking Summary</h3>
              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <div className="flex justify-between gap-4">
                  <span>Room</span>
                  <span>{data.roomId ? data.roomId.replace(/-/g, " ") : "Deluxe Queen Room"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Check-in</span>
                  <span>{data.checkIn || "-"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Check-out</span>
                  <span>{data.checkOut || "-"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Nights</span>
                  <span>{nights}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Accommodation</span>
                  <span>R {accommodationTotal}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Extras</span>
                  <span>R {extrasTotal}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Services</span>
                  <span>R {serviceTotal}</span>
                </div>
                <div className="flex justify-between gap-4 border-t border-yellow-200 pt-3 text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span>R {total}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={prev} className="px-4 py-2 bg-gray-200 rounded">Back</button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-4 py-2 bg-haven text-white rounded disabled:opacity-60"
              >
                {loading ? "Processing..." : "Pay & Confirm"}
              </button>
            </div>

            {error && <div className="mt-4 rounded bg-red-50 p-3 text-red-700">{error}</div>}
          </div>
        )}
      </div>
    </div>
  );
}