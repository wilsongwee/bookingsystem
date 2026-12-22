// Booking rules and room list. Edit this file to adjust the system —
// no other code changes are needed for the common tweaks.
window.BOOKING_CONFIG = {
  // Google Sheets backend: paste the Apps Script web app URL here (see
  // apps-script/SETUP.md). Leave empty to keep bookings in this browser only.
  sheetsApiUrl: "",

  // Operating hours (24h clock). Slots are generated from open to close;
  // 0 and 24 = round the clock (twelve 2-hour blocks).
  openHour: 0,
  closeHour: 24,

  // Length of one booking block, in hours.
  blockHours: 2,

  // Optional usage cap: maximum hours one person may hold per day, across all
  // rooms. null = no cap (people may book as many blocks as they like).
  // Set a number (e.g. 4) if utilisation data shows rooms are oversubscribed.
  maxHoursPerPersonPerDay: null,

  // If nobody has turned up this many minutes after the start, anyone may use
  // the room. Shown to users; not enforced by the system.
  noShowReleaseMinutes: 15,

  // How many days ahead people can book (0 = today only).
  bookingWindowDays: 7,

  // Allow weekend bookings?
  allowWeekends: true,

  // Room types, in display order. `label` is the heading shown for the group,
  // `icon` one of: presentation, briefcase, monitor, sofa, users;
  // `colour` one of: purple, amber, blue.
  roomTypes: [
    { type: "Phoenix", label: "Phoenix Nest & Den", icon: "presentation", colour: "purple" },
    { type: "Phoenix Perch Pod", label: "Phoenix Perch", icon: "monitor", colour: "amber" },
    { type: "Meeting Room", label: "Meeting Rooms", icon: "users", colour: "blue" },
  ],

  // Bookable rooms. `type` is the main-page group; `purpose` and `unit` are
  // shown under the name. Changing an `id` detaches existing bookings from
  // that room, so rename with `name` instead.
  rooms: [
    { id: "phoenix-nest", name: "Phoenix Nest", type: "Phoenix", purpose: "Instructor's Office", unit: "01-04" },
    { id: "phoenix-den", name: "Phoenix Den", type: "Phoenix", purpose: "Briefing Room", unit: "01-12" },

    { id: "spartan", name: "Spartan", type: "Meeting Room", purpose: "WC Office", unit: "01-03A" },
    { id: "titan", name: "Titan", type: "Meeting Room", purpose: "WSM Office", unit: "01-05" },
    { id: "atlas", name: "Atlas", type: "Meeting Room", purpose: "PC 1 Office", unit: "01-08" },
    { id: "orion", name: "Orion", type: "Meeting Room", purpose: "PC 2 Office", unit: "01-09" },
    { id: "apex", name: "Apex", type: "Meeting Room", purpose: "PC 3 Office", unit: "01-10" },
    { id: "sentinel", name: "Sentinel", type: "Meeting Room", purpose: "PC 4 Office", unit: "01-11" },

    { id: "perch-1", name: "Phoenix Perch Pod 1", type: "Phoenix Perch Pod", purpose: "WHQ", unit: "01-03" },
    { id: "perch-2", name: "Phoenix Perch Pod 2", type: "Phoenix Perch Pod", purpose: "WHQ", unit: "01-03" },
    { id: "perch-3", name: "Phoenix Perch Pod 3", type: "Phoenix Perch Pod", purpose: "WHQ", unit: "01-03" },
    { id: "perch-4", name: "Phoenix Perch Pod 4", type: "Phoenix Perch Pod", purpose: "WHQ", unit: "01-03" },
    { id: "perch-5", name: "Phoenix Perch Pod 5", type: "Phoenix Perch Pod", purpose: "WHQ", unit: "01-03" },
    { id: "perch-6", name: "Phoenix Perch Pod 6", type: "Phoenix Perch Pod", purpose: "WHQ", unit: "01-03" },
    { id: "perch-7", name: "Phoenix Perch Pod 7", type: "Phoenix Perch Pod", purpose: "WHQ", unit: "01-03" },
  ],
};
