import { Airport, FlightOffer } from "@/types/travel";

export const airports: Airport[] = [
  { code: "NYC", city: "New York", country: "United States", name: "John F. Kennedy Intl", timezoneOffset: -5 },
  { code: "LON", city: "London", country: "United Kingdom", name: "Heathrow Airport", timezoneOffset: 0 },
  { code: "PAR", city: "Paris", country: "France", name: "Charles de Gaulle", timezoneOffset: 1 },
  { code: "JTR", city: "Santorini", country: "Greece", name: "Santorini Thira", timezoneOffset: 2 },
  { code: "HKT", city: "Phuket", country: "Thailand", name: "Phuket International", timezoneOffset: 7 },
  { code: "DPS", city: "Bali", country: "Indonesia", name: "Ngurah Rai Intl", timezoneOffset: 8 },
  { code: "DXB", city: "Dubai", country: "United Arab Emirates", name: "Dubai International", timezoneOffset: 4 },
  { code: "CMB", city: "Colombo", country: "Sri Lanka", name: "Bandaranaike Intl", timezoneOffset: 5.5 },
  { code: "KIX", city: "Kyoto / Osaka", country: "Japan", name: "Kansai International", timezoneOffset: 9 },
  { code: "ZRH", city: "Zurich", country: "Switzerland", name: "Zurich Airport", timezoneOffset: 1 },
  { code: "MLE", city: "Malé", country: "Maldives", name: "Velana International", timezoneOffset: 5 },
  { code: "ROM", city: "Rome", country: "Italy", name: "Fiumicino Airport", timezoneOffset: 1 },
  { code: "IST", city: "Istanbul", country: "Türkiye", name: "Istanbul Airport", timezoneOffset: 3 },
  { code: "SIN", city: "Singapore", country: "Singapore", name: "Changi Airport", timezoneOffset: 8 },
];

const fictionalCarriers = [
  { name: "Meridian Air (Illustrative)", code: "MR" },
  { name: "Horizon Skyways (Illustrative)", code: "HS" },
  { name: "Solstice Airways (Illustrative)", code: "SL" },
  { name: "Azure Wing (Illustrative)", code: "AW" },
];

export function generateIllustrativeFlights(
  originCode: string,
  destinationCode: string,
  cabinClass: FlightOffer["cabinClass"] = "Economy"
): FlightOffer[] {
  const origin = airports.find((a) => a.code === originCode) || airports[0];
  const dest = airports.find((a) => a.code === destinationCode) || airports[3];

  const tzDiff = Math.abs(dest.timezoneOffset - origin.timezoneOffset);
  const baseMinutes = Math.max(115, 160 + tzDiff * 55);

  const cabinMultiplier =
    cabinClass === "First"
      ? 3.1
      : cabinClass === "Business"
      ? 2.2
      : cabinClass === "Premium Economy"
      ? 1.45
      : 1;

  const templates: Array<{
    depHour: number;
    depMin: number;
    stops: 0 | 1;
    stopCity?: string;
    extraMin: number;
    fareFactor: number;
  }> = [
    { depHour: 7, depMin: 45, stops: 0, extraMin: 0, fareFactor: 1.12 },
    { depHour: 10, depMin: 20, stops: 1, stopCity: "DXB", extraMin: 115, fareFactor: 0.88 },
    { depHour: 14, depMin: 15, stops: 0, extraMin: 15, fareFactor: 1.05 },
    { depHour: 18, depMin: 50, stops: 1, stopCity: "IST", extraMin: 140, fareFactor: 0.82 },
    { depHour: 22, depMin: 10, stops: 0, extraMin: 10, fareFactor: 0.96 },
  ];

  return templates.map((tpl, idx) => {
    const carrier = fictionalCarriers[idx % fictionalCarriers.length];
    const durationMinutes = Math.round(baseMinutes + tpl.extraMin);
    const depTotalMin = tpl.depHour * 60 + tpl.depMin;
    const arrTotalMin = (depTotalMin + durationMinutes) % (24 * 60);
    const arrHour = Math.floor(arrTotalMin / 60);
    const arrMin = arrTotalMin % 60;

    const baseFareUsd = Math.round(
      (280 + tzDiff * 48) * tpl.fareFactor * cabinMultiplier
    );

    return {
      id: `flt-${origin.code}-${dest.code}-${idx + 1}`,
      carrierName: carrier.name,
      carrierCode: carrier.code,
      flightNumber: `${carrier.code} ${210 + idx * 37}`,
      originCode: origin.code,
      destinationCode: dest.code,
      departureTime: `${String(tpl.depHour).padStart(2, "0")}:${String(tpl.depMin).padStart(2, "0")}`,
      arrivalTime: `${String(arrHour).padStart(2, "0")}:${String(arrMin).padStart(2, "0")}`,
      durationMinutes,
      stops: tpl.stops,
      stopCity: tpl.stopCity,
      cabinClass,
      baggage:
        cabinClass === "Economy"
          ? "1 × 23kg checked + cabin bag"
          : "2 × 32kg checked + cabin bag",
      baseFareUsd,
    };
  });
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}
