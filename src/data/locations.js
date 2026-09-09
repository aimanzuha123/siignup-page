// Local mock data for the State -> City -> College dependency chain.
// Frontend-only, no backend calls. Extend freely without touching UI code.

export const LOCATIONS = {
  Karnataka: {
    cities: {
      Bengaluru: [
        'RV College of Engineering',
        'Christ University',
        'PES University',
        'Bangalore Institute of Technology',
      ],
      Mysuru: [
        'National Institute of Engineering',
        'University of Mysore',
        'Vidyavardhaka College of Engineering',
      ],
      Mangaluru: [
        'NMAM Institute of Technology',
        'St Aloysius College',
        'Canara Engineering College',
      ],
    },
  },
  Maharashtra: {
    cities: {
      Mumbai: [
        'St. Xavier\u2019s College',
        'IIT Bombay',
        'NMIMS',
        'Sydenham College',
      ],
      Pune: [
        'Fergusson College',
        'College of Engineering Pune',
        'Symbiosis International University',
      ],
      Nagpur: [
        'VNIT Nagpur',
        'RTM Nagpur University',
      ],
    },
  },
  Delhi: {
    cities: {
      'New Delhi': [
        'Delhi University',
        'IIT Delhi',
        'Jamia Millia Islamia',
      ],
      Dwarka: [
        'IGDTUW',
        'NSUT East Campus',
      ],
    },
  },
  'Tamil Nadu': {
    cities: {
      Chennai: [
        'Anna University',
        'IIT Madras',
        'Loyola College',
        'SRM Institute of Science and Technology',
      ],
      Coimbatore: [
        'PSG College of Technology',
        'Coimbatore Institute of Technology',
      ],
    },
  },
  Telangana: {
    cities: {
      Hyderabad: [
        'IIIT Hyderabad',
        'Osmania University',
        'BITS Pilani Hyderabad',
      ],
      Warangal: [
        'NIT Warangal',
        'Kakatiya University',
      ],
    },
  },
};

export const STATES = Object.keys(LOCATIONS);

export function getCitiesForState(state) {
  if (!state || !LOCATIONS[state]) return [];
  return Object.keys(LOCATIONS[state].cities);
}

export function getCollegesForCity(state, city) {
  if (!state || !city || !LOCATIONS[state]) return [];
  return LOCATIONS[state].cities[city] || [];
}

// Reusable "I don't see mine / not a student" escape hatch so the
// dependent-dropdown flow never traps a user who has no matching option.
export const OTHER_OPTION = 'Other / Not listed';
