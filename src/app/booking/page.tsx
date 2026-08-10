"use client";

import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function BookingPage(){
  
  const [step, setStep] = useState(1);
  const [data, setData] = useState<any>({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculatePrice = () => {
    let roomPrice = 0;

    switch (data.roomId) {
      case "deluxe-queen":
        roomPrice = 1200;
        break;

      case "executive-king":
        roomPrice = 1800;
        break;

      case "luxury-suite":
        roomPrice = 2500;
        break;

      default:
        roomPrice = 1200;
    }
    
    const nights =
      startDate && endDate
        ? Math.ceil(
          (endDate.getTime() - startDate.getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 1;

    let total = roomPrice * nights;

    if (data.extras?.breakfast)
      total += 150 * nights;

    if (data.extras?.airport)
      total += 500;

    if (data.service === "Cape Town Tour")
      total += 1200;

    if (data.service === "Wine Tour")
      total += 1500;

    return total;
  };

  const next = ()=> setStep(s=> Math.min(4, s+1));
  const prev = ()=> setStep(s=> Math.max(1, s-1));

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  
  const submitPayment = async () => {
    
    setLoading(true);
    setError(null);

    try {
      
      const bookingData = {
        ...data,
        amount: calculatePrice(),
      };

      const res = await fetch(
        "/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingData),
        }
      );

      const j = await res.json();

      if (j.success) {

        const pay = await fetch(
          "/api/payfast",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              amount: bookingData.amount,
            item_name: "Booking",
            bookingId: j.bookingId,
          }),
        }
      );

      const pj = await pay.json();

      if (pj.success && pj.redirect) {
        window.location.href = pj.redirect;
      }

    } else {

      setError("Booking error");

    }

  } catch (err: any) {

    setError(err.message);

  } finally {

    setLoading(false);

  }
};

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Booking</h1>
      <div className="mt-6 bg-white p-6 rounded shadow">
        <div>Step {step} of 4</div>
        {step===1 && (
          <div>
            <label>Choose dates</label>
            <div className="mt-2 flex gap-2">
              <DatePicker selected={startDate} onChange={(d:any)=>{ setStartDate(d); setData({...data, checkIn: d ? d.toISOString().split('T')[0] : ''}); }} selectsStart startDate={startDate} endDate={endDate} placeholderText="Check-in" className="border p-2 rounded" />
              <DatePicker selected={endDate} onChange={(d:any)=>{ setEndDate(d); setData({...data, checkOut: d ? d.toISOString().split('T')[0] : ''}); }} selectsEnd startDate={startDate} endDate={endDate} minDate={startDate} placeholderText="Check-out" className="border p-2 rounded" />
            </div>
            <button onClick={next} disabled={!startDate || !endDate} className="mt-4 px-4 py-2 bg-haven text-white rounded disabled:opacity-50">Next</button>
          </div>
        )}
        {step===2 && (
          <div>
            <label>Choose room</label>
            <select className="block w-full border p-2 rounded mt-2" onChange={e=>setData({...data, roomId: e.target.value})}>
              <option value="deluxe-queen">Deluxe Queen</option>
              <option value="executive-king">Executive King</option>
              <option value="luxury-suite">Luxury Suite</option>
            </select>
            <div className="mt-4">
              <button onClick={prev} className="mr-2 px-4 py-2 bg-gray-200 rounded">Back</button>
              <button
                onClick={async () => {
                  try {
                    const res = await fetch("/api/availability", {
                      method: "POST",
                    });

                    const data = await res.json();

                    console.log(data);
                    
                    if (data.available) {
                      next();
                    } else {
                      alert("Room unavailable");
                    }
                  } catch (error) {
                    console.log(error);
                    alert("Server error");
                  }
                }}
                className="px-4 py-2 bg-haven text-white rounded"
              >
                Next
                </button>
            </div>
          </div>
        )}
        {step===3 && (
          <div>
            <label>Guest name</label>
            <input className="block w-full border p-2 rounded mt-2" onChange={e=>setData({...data, guestName: e.target.value})} />
            <label className="mt-3">Email</label>
            <input className="block w-full border p-2 rounded mt-2" onChange={e=>setData({...data, email: e.target.value})} />
            <button onClick={prev} className="mt-4 mr-2 px-4 py-2 bg-gray-200 rounded">Back</button>
            <button onClick={next} className="mt-4 px-4 py-2 bg-haven text-white rounded">Next</button>
          </div>
        )}
        {step===4 && (
        <div>

        <div className="mb-4">Extras</div>

        <label className="block">
        <input
        type="checkbox"
        onChange={e =>
        setData({
        ...data,
        extras:{
        ...data.extras,
        breakfast:e.target.checked
        }
        })
        }
        />
        Breakfast
        </label>
        
        <label className="block">
        <input
        type="checkbox"
        onChange={e =>
        setData({
        ...data,
        extras:{
        ...data.extras,
        airport:e.target.checked
        }
        })
        }
        />
        Airport transfer
        </label>
        
        <label className="mt-6 block">
        Service Required
        </label>
        
        <select
        className="block w-full border p-2 rounded mt-2"
        onChange={e =>
        setData({
        ...data,
        service:e.target.value
        })
        }
        >

        <option>Accommodation Only</option>
        <option>Cape Town Tour</option>
        <option>Wine Tour</option>
        <option>Airport Transfer</option>
        <option>Accommodation + Tour Package</option>
        
        </select>
        
        <div className="mt-6 p-4 bg-yellow-50 rounded">

        <h3 className="font-bold text-xl">
        Booking Summary
        </h3>

        <p>Room: {data.roomId}</p>

        <p>Check In: {data.checkIn}</p>

        <p>Check Out: {data.checkOut}</p>

        <p>Service: {data.service}</p>

        <p className="mt-4 text-2xl font-bold text-green-700">
        Total: R {calculatePrice()}
        </p>
        
        </div>
        
        <button
        onClick={prev}
        className="mt-4 mr-2 px-4 py-2 bg-gray-200 rounded"
        >
        Back
        </button>
        
        <button
        onClick={submitPayment}
        disabled={loading}
        className="mt-4 px-4 py-2 bg-haven text-white rounded"
        >
        {loading ? "Processing..." : "Pay & Confirm"}
        </button>
        
        {error && (
        <div className="mt-2 text-red-600">
        {error}
        </div>
      )}
      
      </div>
      )}
      </div>
    </div>
  );
}