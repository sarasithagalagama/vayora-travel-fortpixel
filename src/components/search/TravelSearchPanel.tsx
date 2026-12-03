"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plane,
  Building2,
  Compass,
  Package,
  ArrowLeftRight,
  Search,
  Calendar,
  Users,
  MapPin,
} from "lucide-react";
import { airports } from "@/data/flights";
import { destinations } from "@/data/destinations";

type SearchTab = "flights" | "hotels" | "tours" | "packages";

export function TravelSearchPanel() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("flights");

  // Flights state
  const [tripType, setTripType] = useState<"round" | "oneway">("round");
  const [origin, setOrigin] = useState("NYC");
  const [destAirport, setDestAirport] = useState("JTR");
  const [departDate, setDepartDate] = useState("2026-06-15");
  const [returnDate, setReturnDate] = useState("2026-06-22");
  const [flightTravelers, setFlightTravelers] = useState(2);
  const [cabinClass, setCabinClass] = useState("Economy");

  // Hotels state
  const [hotelDest, setHotelDest] = useState("santorini-greece");
  const [checkIn, setCheckIn] = useState("2026-06-15");
  const [checkOut, setCheckOut] = useState("2026-06-20");
  const [hotelAdults, setHotelAdults] = useState(2);
  const [hotelRooms, setHotelRooms] = useState(1);

  // Tours state
  const [tourDest, setTourDest] = useState("");
  const [tourDate, setTourDate] = useState("2026-06-15");
  const [tourStyle, setTourStyle] = useState("All");

  // Packages state
  const [pkgDest, setPkgDest] = useState("");
  const [pkgBudget, setPkgBudget] = useState("2000");

  const [errorMsg, setErrorMsg] = useState("");

  const swapAirports = () => {
    setOrigin(destAirport);
    setDestAirport(origin);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (activeTab === "flights") {
      if (tripType === "round" && returnDate < departDate) {
        setErrorMsg("Return date must be after departure date.");
        return;
      }
      const params = new URLSearchParams({
        origin,
        destination: destAirport,
        depart: departDate,
        ...(tripType === "round" ? { return: returnDate } : {}),
        travelers: String(flightTravelers),
        cabin: cabinClass,
        type: tripType,
      });
      router.push(`/flights?${params.toString()}`);
      return;
    }

    if (activeTab === "hotels") {
      if (checkOut <= checkIn) {
        setErrorMsg("Check-out date must be after check-in date.");
        return;
      }
      const params = new URLSearchParams({
        destination: hotelDest,
        checkIn,
        checkOut,
        adults: String(hotelAdults),
        rooms: String(hotelRooms),
      });
      router.push(`/hotels?${params.toString()}`);
      return;
    }

    if (activeTab === "tours") {
      const params = new URLSearchParams({
        ...(tourDest ? { destination: tourDest } : {}),
        ...(tourStyle !== "All" ? { style: tourStyle } : {}),
        date: tourDate,
      });
      router.push(`/tours?${params.toString()}`);
      return;
    }

    const params = new URLSearchParams({
      ...(pkgDest ? { destination: pkgDest } : {}),
      maxPrice: pkgBudget,
    });
    router.push(`/packages?${params.toString()}`);
  };

  const tabs: { id: SearchTab; label: string; icon: React.ReactNode }[] = [
    { id: "flights", label: "Flights", icon: <Plane className="w-4 h-4" /> },
    { id: "hotels", label: "Hotels", icon: <Building2 className="w-4 h-4" /> },
    { id: "tours", label: "Tours", icon: <Compass className="w-4 h-4" /> },
    { id: "packages", label: "Packages", icon: <Package className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-white rounded-2xl md:rounded-3xl shadow-[0_18px_50px_rgba(16,44,70,0.10)] border border-[#DFE7EE] p-4 sm:p-6">
      {/* Tabs + Trip Type */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DFE7EE]">
        <div
          role="tablist"
          aria-label="Travel Search Categories"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setErrorMsg("");
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#EDF6FC] text-[#0964C6]"
                    : "text-[#526577] hover:text-[#102C46] hover:bg-slate-50"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "flights" && (
          <div className="flex items-center gap-2 text-xs font-medium">
            <button
              type="button"
              onClick={() => setTripType("round")}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                tripType === "round"
                  ? "bg-[#102C46] text-white"
                  : "bg-[#EDF6FC] text-[#526577]"
              }`}
            >
              Round Trip
            </button>
            <button
              type="button"
              onClick={() => setTripType("oneway")}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                tripType === "oneway"
                  ? "bg-[#102C46] text-white"
                  : "bg-[#EDF6FC] text-[#526577]"
              }`}
            >
              One Way
            </button>
          </div>
        )}
      </div>

      {/* Form Fields */}
      <form onSubmit={handleSearch} className="pt-4">
        {activeTab === "flights" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                From
              </label>
              <div className="relative">
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full h-12 px-3.5 rounded-xl border border-[#DFE7EE] bg-white text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
                >
                  {airports.map((a) => (
                    <option key={a.code} value={a.code}>
                      {a.city} ({a.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="hidden md:flex md:col-span-1 justify-center pb-1">
              <button
                type="button"
                onClick={swapAirports}
                aria-label="Swap origin and destination"
                className="w-10 h-10 rounded-full border border-[#DFE7EE] flex items-center justify-center text-[#0964C6] hover:bg-[#EDF6FC] transition-colors"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                To
              </label>
              <select
                value={destAirport}
                onChange={(e) => setDestAirport(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-[#DFE7EE] bg-white text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
              >
                {airports.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Depart
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className="w-full h-12 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
                />
              </div>
            </div>

            {tripType === "round" ? (
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-[#526577] mb-1">
                  Return
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full h-12 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
                />
              </div>
            ) : (
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-[#526577] mb-1">
                  Cabin &amp; Travelers
                </label>
                <select
                  value={`${flightTravelers}-${cabinClass}`}
                  onChange={(e) => {
                    const [t, c] = e.target.value.split("-");
                    setFlightTravelers(Number(t));
                    setCabinClass(c);
                  }}
                  className="w-full h-12 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
                >
                  <option value="1-Economy">1 Adult, Economy</option>
                  <option value="2-Economy">2 Adults, Economy</option>
                  <option value="2-Business">2 Adults, Business</option>
                  <option value="4-Economy">4 Travelers, Economy</option>
                </select>
              </div>
            )}

            <div className="md:col-span-1">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                aria-label="Search Flights"
              >
                <Search className="w-4 h-4" />
                <span className="md:hidden">Search Flights</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "hotels" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-4">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Destination
              </label>
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-[#0964C6] absolute left-3 pointer-events-none" />
                <select
                  value={hotelDest}
                  onChange={(e) => setHotelDest(e.target.value)}
                  className="w-full h-12 pl-9 pr-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
                >
                  {destinations.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}, {d.country}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full h-12 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full h-12 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Guests &amp; Rooms
              </label>
              <div className="relative flex items-center">
                <Users className="w-4 h-4 text-[#0964C6] absolute left-3 pointer-events-none" />
                <select
                  value={`${hotelAdults}-${hotelRooms}`}
                  onChange={(e) => {
                    const [a, r] = e.target.value.split("-");
                    setHotelAdults(Number(a));
                    setHotelRooms(Number(r));
                  }}
                  className="w-full h-12 pl-9 pr-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
                >
                  <option value="2-1">2 Adults, 1 Room</option>
                  <option value="1-1">1 Adult, 1 Room</option>
                  <option value="4-2">4 Adults, 2 Rooms</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Search className="w-4 h-4" />
                <span>Search Hotels</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "tours" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-4">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Destination
              </label>
              <select
                value={tourDest}
                onChange={(e) => setTourDest(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
              >
                <option value="">All Destinations</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}, {d.country}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Preferred Departure
              </label>
              <div className="relative flex items-center">
                <Calendar className="w-4 h-4 text-[#0964C6] absolute left-3 pointer-events-none" />
                <input
                  type="date"
                  value={tourDate}
                  onChange={(e) => setTourDate(e.target.value)}
                  className="w-full h-12 pl-9 pr-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Travel Style
              </label>
              <select
                value={tourStyle}
                onChange={(e) => setTourStyle(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
              >
                <option value="All">All Styles</option>
                <option value="Adventure">Adventure</option>
                <option value="Culture">Culture</option>
                <option value="Beach">Beach</option>
                <option value="City Break">City Break</option>
                <option value="Luxury">Luxury</option>
                <option value="Nature">Nature</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Search className="w-4 h-4" />
                <span>Find Tours</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "packages" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-5">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Destination
              </label>
              <select
                value={pkgDest}
                onChange={(e) => setPkgDest(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
              >
                <option value="">Any Destination</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}, {d.country}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-5">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Illustrative Budget (per person)
              </label>
              <select
                value={pkgBudget}
                onChange={(e) => setPkgBudget(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534] focus:outline-none focus:border-[#0964C6]"
              >
                <option value="1000">Up to $1,000</option>
                <option value="1500">Up to $1,500</option>
                <option value="2000">Up to $2,000</option>
                <option value="3000">All Packages</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Search className="w-4 h-4" />
                <span>Explore</span>
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <p className="mt-2.5 text-xs font-medium text-red-600" role="alert">
            {errorMsg}
          </p>
        )}
      </form>
    </div>
  );
}
