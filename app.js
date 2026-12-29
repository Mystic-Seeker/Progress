// Weekly Progress Tracker - Mobile Edition with Sound, Streaks & 1-Hour Event Reminders
// Rich Brown Contrast Theme with Web Audio Chime, Time Filters & Specific Day View

(function () {
  'use strict';

  // --- Storage Key ---
  const STORAGE_KEY = 'weekly_progress_tracker_mobile_v8';

  // --- Multi-Year Indian Festivals & National Holidays Database ---
  const INDIAN_FESTIVALS = {
    // 2024
    '2024-01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '2024-01-14': { name: 'Sankranti', fullName: 'Makar Sankranti / Pongal / Lohri', emoji: '🪁' },
    '2024-01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '2024-03-08': { name: 'Shivratri', fullName: 'Maha Shivratri', emoji: '🔱' },
    '2024-03-24': { name: 'Chhoti Holi', fullName: 'Holika Dahan', emoji: '🔥' },
    '2024-03-25': { name: 'Holi', fullName: 'Holi - Festival of Colors', emoji: '🎨' },
    '2024-04-11': { name: 'Eid ul-Fitr', fullName: 'Eid al-Fitr', emoji: '🌙' },
    '2024-04-14': { name: 'Ambedkar J.', fullName: 'Baisakhi / Ambedkar Jayanti', emoji: '🌾' },
    '2024-04-17': { name: 'Ram Navami', fullName: 'Rama Navami', emoji: '🏹' },
    '2024-06-17': { name: 'Bakrid', fullName: 'Eid al-Adha (Bakrid)', emoji: '🌙' },
    '2024-08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '2024-08-19': { name: 'Rakhi', fullName: 'Raksha Bandhan', emoji: '🧵' },
    '2024-08-26': { name: 'Janmashtami', fullName: 'Krishna Janmashtami', emoji: '🦚' },
    '2024-09-07': { name: 'Ganesh Ch.', fullName: 'Ganesh Chaturthi', emoji: '🐘' },
    '2024-10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '2024-10-12': { name: 'Dussehra', fullName: 'Dussehra (Vijayadashami)', emoji: '🏹' },
    '2024-10-20': { name: 'Karwa Chauth', fullName: 'Karwa Chauth', emoji: '🌕' },
    '2024-10-29': { name: 'Dhanteras', fullName: 'Dhanteras', emoji: '🪙' },
    '2024-10-31': { name: 'Diwali', fullName: 'Diwali (Deepavali)', emoji: '🪔' },
    '2024-11-02': { name: 'Bhai Dooj', fullName: 'Bhai Dooj', emoji: '👫' },
    '2024-11-07': { name: 'Chhath Puja', fullName: 'Chhath Puja', emoji: '🌅' },
    '2024-11-15': { name: 'Gurpurab', fullName: 'Guru Nanak Jayanti', emoji: 'ੴ' },
    '2024-12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' },

    // 2025
    '2025-01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '2025-01-14': { name: 'Sankranti', fullName: 'Makar Sankranti / Pongal', emoji: '🪁' },
    '2025-01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '2025-02-26': { name: 'Shivratri', fullName: 'Maha Shivratri', emoji: '🔱' },
    '2025-03-13': { name: 'Chhoti Holi', fullName: 'Holika Dahan', emoji: '🔥' },
    '2025-03-14': { name: 'Holi', fullName: 'Holi - Festival of Colors', emoji: '🎨' },
    '2025-03-31': { name: 'Eid ul-Fitr', fullName: 'Eid al-Fitr (Ramzan Eid)', emoji: '🌙' },
    '2025-04-06': { name: 'Ram Navami', fullName: 'Rama Navami', emoji: '🏹' },
    '2025-04-14': { name: 'Ambedkar J.', fullName: 'Baisakhi / Ambedkar Jayanti', emoji: '🌾' },
    '2025-06-07': { name: 'Bakrid', fullName: 'Eid al-Adha (Bakrid)', emoji: '🌙' },
    '2025-08-09': { name: 'Rakhi', fullName: 'Raksha Bandhan', emoji: '🧵' },
    '2025-08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '2025-08-16': { name: 'Janmashtami', fullName: 'Krishna Janmashtami', emoji: '🦚' },
    '2025-08-27': { name: 'Ganesh Ch.', fullName: 'Ganesh Chaturthi', emoji: '🐘' },
    '2025-10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '2025-10-02': { name: 'Dussehra', fullName: 'Dussehra (Vijayadashami)', emoji: '🏹' },
    '2025-10-10': { name: 'Karwa Chauth', fullName: 'Karwa Chauth', emoji: '🌕' },
    '2025-10-18': { name: 'Dhanteras', fullName: 'Dhanteras', emoji: '🪙' },
    '2025-10-19': { name: 'Choti Diwali', fullName: 'Naraka Chaturdashi / Choti Diwali', emoji: '🪔' },
    '2025-10-20': { name: 'Diwali', fullName: 'Diwali (Deepavali / Lakshmi Puja)', emoji: '🪔' },
    '2025-10-22': { name: 'Govardhan', fullName: 'Govardhan Puja', emoji: '🐄' },
    '2025-10-23': { name: 'Bhai Dooj', fullName: 'Bhai Dooj', emoji: '👫' },
    '2025-10-27': { name: 'Chhath Puja', fullName: 'Chhath Puja', emoji: '🌅' },
    '2025-11-05': { name: 'Gurpurab', fullName: 'Guru Nanak Jayanti', emoji: 'ੴ' },
    '2025-12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' },

    // 2026
    '2026-01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '2026-01-14': { name: 'Sankranti', fullName: 'Makar Sankranti / Pongal / Lohri', emoji: '🪁' },
    '2026-01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '2026-02-15': { name: 'Shivratri', fullName: 'Maha Shivratri', emoji: '🔱' },
    '2026-03-03': { name: 'Chhoti Holi', fullName: 'Holika Dahan / Chhoti Holi', emoji: '🔥' },
    '2026-03-04': { name: 'Holi', fullName: 'Holi - Festival of Colors', emoji: '🎨' },
    '2026-03-20': { name: 'Eid ul-Fitr', fullName: 'Eid al-Fitr (Ramzan Eid)', emoji: '🌙' },
    '2026-03-21': { name: 'Eid ul-Fitr', fullName: 'Eid al-Fitr (Ramzan Eid)', emoji: '🌙' },
    '2026-03-27': { name: 'Ram Navami', fullName: 'Rama Navami', emoji: '🏹' },
    '2026-03-31': { name: 'Mahavir J.', fullName: 'Mahavir Jayanti', emoji: '🕊️' },
    '2026-04-03': { name: 'Good Friday', fullName: 'Good Friday', emoji: '✝️' },
    '2026-04-14': { name: 'Baisakhi', fullName: 'Baisakhi / Ambedkar Jayanti / Tamil New Year', emoji: '🌾' },
    '2026-05-01': { name: 'Buddha P.', fullName: 'Buddha Purnima', emoji: '☸️' },
    '2026-05-27': { name: 'Bakrid', fullName: 'Eid al-Adha (Bakrid)', emoji: '🌙' },
    '2026-06-26': { name: 'Muharram', fullName: 'Muharram', emoji: '🕌' },
    '2026-08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '2026-08-28': { name: 'Rakhi', fullName: 'Raksha Bandhan', emoji: '🧵' },
    '2026-09-04': { name: 'Janmashtami', fullName: 'Krishna Janmashtami', emoji: '🦚' },
    '2026-09-14': { name: 'Ganesh Ch.', fullName: 'Ganesh Chaturthi / Vinayaka Chavithi', emoji: '🐘' },
    '2026-09-23': { name: 'Anant Ch.', fullName: 'Anant Chaturdashi (Ganesh Visarjan)', emoji: '🙏' },
    '2026-10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '2026-10-11': { name: 'Navratri', fullName: 'Navratri Begins (Ghatasthapana)', emoji: '🌸' },
    '2026-10-17': { name: 'Durga Puja', fullName: 'Maha Saptami / Durga Puja Begins', emoji: '🌺' },
    '2026-10-19': { name: 'Maha Navami', fullName: 'Maha Navami / Durga Puja', emoji: '⚔️' },
    '2026-10-20': { name: 'Dussehra', fullName: 'Dussehra (Vijayadashami)', emoji: '🏹' },
    '2026-10-29': { name: 'Karwa Chauth', fullName: 'Karwa Chauth', emoji: '🌕' },
    '2026-11-06': { name: 'Dhanteras', fullName: 'Dhanteras (Dhantrayodashi)', emoji: '🪙' },
    '2026-11-07': { name: 'Choti Diwali', fullName: 'Naraka Chaturdashi / Choti Diwali', emoji: '🪔' },
    '2026-11-08': { name: 'Diwali', fullName: 'Diwali (Deepavali / Lakshmi Puja)', emoji: '🪔' },
    '2026-11-09': { name: 'Govardhan', fullName: 'Govardhan Puja / Annakut', emoji: '🐄' },
    '2026-11-10': { name: 'Bhai Dooj', fullName: 'Bhai Dooj / Bhau Beej', emoji: '👫' },
    '2026-11-15': { name: 'Chhath Puja', fullName: 'Chhath Puja (Surya Shashthi)', emoji: '🌅' },
    '2026-11-24': { name: 'Gurpurab', fullName: 'Guru Nanak Jayanti (Gurpurab)', emoji: 'ੴ' },
    '2026-12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' },

    // 2027
    '2027-01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '2027-01-14': { name: 'Sankranti', fullName: 'Makar Sankranti / Pongal', emoji: '🪁' },
    '2027-01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '2027-03-06': { name: 'Shivratri', fullName: 'Maha Shivratri', emoji: '🔱' },
    '2027-03-10': { name: 'Eid ul-Fitr', fullName: 'Eid al-Fitr (Ramzan Eid)', emoji: '🌙' },
    '2027-03-21': { name: 'Chhoti Holi', fullName: 'Holika Dahan', emoji: '🔥' },
    '2027-03-22': { name: 'Holi', fullName: 'Holi - Festival of Colors', emoji: '🎨' },
    '2027-04-14': { name: 'Ambedkar J.', fullName: 'Baisakhi / Ambedkar Jayanti', emoji: '🌾' },
    '2027-04-15': { name: 'Ram Navami', fullName: 'Rama Navami', emoji: '🏹' },
    '2027-05-17': { name: 'Bakrid', fullName: 'Eid al-Adha (Bakrid)', emoji: '🌙' },
    '2027-08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '2027-08-17': { name: 'Rakhi', fullName: 'Raksha Bandhan', emoji: '🧵' },
    '2027-08-25': { name: 'Janmashtami', fullName: 'Krishna Janmashtami', emoji: '🦚' },
    '2027-09-04': { name: 'Ganesh Ch.', fullName: 'Ganesh Chaturthi', emoji: '🐘' },
    '2027-10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '2027-10-15': { name: 'Dussehra', fullName: 'Dussehra (Vijayadashami)', emoji: '🏹' },
    '2027-10-19': { name: 'Karwa Chauth', fullName: 'Karwa Chauth', emoji: '🌕' },
    '2027-10-28': { name: 'Dhanteras', fullName: 'Dhanteras', emoji: '🪙' },
    '2027-10-29': { name: 'Choti Diwali', fullName: 'Choti Diwali', emoji: '🪔' },
    '2027-10-30': { name: 'Diwali', fullName: 'Diwali (Deepavali)', emoji: '🪔' },
    '2027-11-01': { name: 'Bhai Dooj', fullName: 'Bhai Dooj', emoji: '👫' },
    '2027-11-04': { name: 'Chhath Puja', fullName: 'Chhath Puja', emoji: '🌅' },
    '2027-11-14': { name: 'Gurpurab', fullName: 'Guru Nanak Jayanti', emoji: 'ੴ' },
    '2027-12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' },

    // 2028
    '2028-01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '2028-01-14': { name: 'Sankranti', fullName: 'Makar Sankranti / Pongal', emoji: '🪁' },
    '2028-01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '2028-02-23': { name: 'Shivratri', fullName: 'Maha Shivratri', emoji: '🔱' },
    '2028-02-27': { name: 'Eid ul-Fitr', fullName: 'Eid al-Fitr (Ramzan Eid)', emoji: '🌙' },
    '2028-03-10': { name: 'Chhoti Holi', fullName: 'Holika Dahan', emoji: '🔥' },
    '2028-03-11': { name: 'Holi', fullName: 'Holi - Festival of Colors', emoji: '🎨' },
    '2028-04-04': { name: 'Ram Navami', fullName: 'Rama Navami', emoji: '🏹' },
    '2028-04-14': { name: 'Ambedkar J.', fullName: 'Baisakhi / Ambedkar Jayanti', emoji: '🌾' },
    '2028-05-05': { name: 'Bakrid', fullName: 'Eid al-Adha', emoji: '🌙' },
    '2028-08-05': { name: 'Rakhi', fullName: 'Raksha Bandhan', emoji: '🧵' },
    '2028-08-13': { name: 'Janmashtami', fullName: 'Krishna Janmashtami', emoji: '🦚' },
    '2028-08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '2028-08-24': { name: 'Ganesh Ch.', fullName: 'Ganesh Chaturthi', emoji: '🐘' },
    '2028-09-28': { name: 'Dussehra', fullName: 'Dussehra (Vijayadashami)', emoji: '🏹' },
    '2028-10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '2028-10-15': { name: 'Dhanteras', fullName: 'Dhanteras', emoji: '🪙' },
    '2028-10-17': { name: 'Diwali', fullName: 'Diwali (Deepavali)', emoji: '🪔' },
    '2028-10-19': { name: 'Bhai Dooj', fullName: 'Bhai Dooj', emoji: '👫' },
    '2028-11-02': { name: 'Gurpurab', fullName: 'Guru Nanak Jayanti', emoji: 'ੴ' },
    '2028-12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' },

    // 2029
    '2029-01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '2029-01-14': { name: 'Sankranti', fullName: 'Makar Sankranti', emoji: '🪁' },
    '2029-01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '2029-02-28': { name: 'Chhoti Holi', fullName: 'Holika Dahan', emoji: '🔥' },
    '2029-03-01': { name: 'Holi', fullName: 'Holi - Festival of Colors', emoji: '🎨' },
    '2029-08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '2029-10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '2029-10-18': { name: 'Dussehra', fullName: 'Dussehra (Vijayadashami)', emoji: '🏹' },
    '2029-11-05': { name: 'Diwali', fullName: 'Diwali (Deepavali)', emoji: '🪔' },
    '2029-12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' },

    // 2030
    '2030-01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '2030-01-14': { name: 'Sankranti', fullName: 'Makar Sankranti', emoji: '🪁' },
    '2030-01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '2030-03-19': { name: 'Chhoti Holi', fullName: 'Holika Dahan', emoji: '🔥' },
    '2030-03-20': { name: 'Holi', fullName: 'Holi - Festival of Colors', emoji: '🎨' },
    '2030-08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '2030-10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '2030-10-06': { name: 'Dussehra', fullName: 'Dussehra (Vijayadashami)', emoji: '🏹' },
    '2030-10-25': { name: 'Diwali', fullName: 'Diwali (Deepavali)', emoji: '🪔' },
    '2030-12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' }
  };

  // Annual Fixed Holidays for EVERY year (Past, Present & Future)
  const ANNUAL_FIXED = {
    '01-01': { name: 'New Year', fullName: "New Year's Day", emoji: '🎉' },
    '01-14': { name: 'Sankranti', fullName: 'Makar Sankranti / Pongal / Magh Bihu', emoji: '🪁' },
    '01-26': { name: 'Republic Day', fullName: 'Republic Day of India', emoji: '🇮🇳' },
    '04-14': { name: 'Ambedkar J.', fullName: 'Dr. B.R. Ambedkar Jayanti / Baisakhi', emoji: '🌾' },
    '08-15': { name: 'Indep. Day', fullName: 'Independence Day of India', emoji: '🇮🇳' },
    '10-02': { name: 'Gandhi J.', fullName: 'Mahatma Gandhi Jayanti', emoji: '🕊️' },
    '12-25': { name: 'Christmas', fullName: 'Christmas Day', emoji: '🎄' }
  };

  function getIndianFestival(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    const fullKey = `${y}-${m}-${d}`;
    const mmddKey = `${m}-${d}`;

    // 1. Check exact year-specific festival date
    if (INDIAN_FESTIVALS[fullKey]) {
      return INDIAN_FESTIVALS[fullKey];
    }
    // 2. Check universal fixed national festival date
    if (ANNUAL_FIXED[mmddKey]) {
      return ANNUAL_FIXED[mmddKey];
    }
    return null;
  }

  // --- Curated Daily Mindset Quotes ---
  const QUOTES = [
    { text: "You do not rise to the level of your goals. You fall to the level of your systems.", author: "James Clear, Atomic Habits" },
    { text: "Every action you take is a vote for the type of person you wish to become.", author: "James Clear" },
    { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant" },
    { text: "Small habits don't add up, they compound.", author: "James Clear" },
    { text: "Never miss twice. If you miss one day, try to get back on track as quickly as possible.", author: "James Clear" },
    { text: "It is not that we have a short time to live, but that we waste a lot of it.", author: "Seneca" },
    { text: "First make your habits, then your habits make you.", author: "John Dryden" },
    { text: "Consistency is more important than intensity.", author: "Bruce Lee" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "Don’t break the chain. Build momentum every single day.", author: "Jerry Seinfeld" }
  ];

  // --- State ---
  let currentDate = new Date(); // Active viewing week
  let miniCalViewDate = new Date(); // Active month viewed in mini calendar
  let activeFilter = 'all';     // 'all', 'Morning', 'Afternoon', 'Evening'
  let currentQuoteIndex = 0;
  let activeDayIndex = 0;       // 0 = Monday ... 6 = Sunday for the Day View
  let dismissedReminderIds = new Set();
  let currentActiveBannerEventId = null;
  try {
    const savedDismissed = localStorage.getItem('progress_dismissed_reminders');
    if (savedDismissed) {
      dismissedReminderIds = new Set(JSON.parse(savedDismissed));
    }
  } catch (e) {}

  let trackerData = {
    soundEnabled: true,
    notificationsEnabled: false,
    goals: [],
    logs: {},      // { 'YYYY-MM-DD': { goalId: [0, 1, 0, 1, 0, 0, 0] } }
    notes: {},     // { 'YYYY-MM-DD': "Weekly focus note..." }
    dayEvents: {}  // { 'YYYY-MM-DD': [ { id: 'evt_1', title: 'Doctor', time: '16:30', alertOneHour: true, notified: false, completed: false } ] }
  };

  let dailyChartInstance = null;

  // Rich Brown Palette
  const BROWN_PALETTE = {
    espresso: '#2F7F78',
    mocha: '#3B6EA8',
    caramel: '#B7791F',
    sage: '#4F7F52',
    terracotta: '#B4536A',
    walnut: '#4B5563'
  };

  // Habits saved with the old brown colours move to the new ones.
  const OLD_COLOURS = { '#3D2A1C': '#2F7F78', '#5A3A24': '#3B6EA8', '#8C5338': '#B7791F', '#4A6B53': '#4F7F52', '#A64B2A': '#B4536A', '#2D1E18': '#4B5563' };

  const CATEGORY_ICONS = {
    Habit: 'fa-seedling',
    Health: 'fa-dumbbell',
    Study: 'fa-book-open',
    Work: 'fa-briefcase',
    Personal: 'fa-heart',
    Creative: 'fa-palette'
  };

  // --- Audio Feedback (Web Audio API) ---
  function playTickSound(isCheck = true) {
    if (!trackerData.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const audioCtx = new AudioCtx();
      
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      if (isCheck) {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08); // A5
        gain.gain.setValueAtTime(0.09, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(330, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
      }

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch (e) {}
  }

  function playAlertChime() {
    if (!trackerData.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const audioCtx = new AudioCtx();

      // Double gentle attention chime (E5 -> B5)
      const now = audioCtx.currentTime;
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(659.25, now); // E5
      osc1.frequency.setValueAtTime(987.77, now + 0.15); // B5

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc1.connect(gain);
      gain.connect(audioCtx.destination);
      osc1.start(now);
      osc1.stop(now + 0.45);
    } catch (e) {}
  }

  // --- Notification System ---
  function requestNotificationPermission(showFeedback = false) {
    if (NATIVE) { enableNativeAlerts(); return; }
    if (!('Notification' in window)) {
      alert('Notifications are not supported in this browser.');
      return;
    }
    Notification.requestPermission().then((permission) => {
      if (permission === 'granted') {
        trackerData.notificationsEnabled = true;
        saveData();
        updateNotificationUI();
        sendSystemNotification('🔔 Reminders Active!', 'Progress will alert you 1 hour before scheduled events.');
        if (showFeedback) {
          alert('✅ Notification sent! Check your phone notification shade or status bar.');
        }
      } else {
        trackerData.notificationsEnabled = false;
        saveData();
        updateNotificationUI();
        alert('⚠️ Notification permission was blocked. To fix: Open phone Settings ➔ Apps ➔ Chrome ➔ Notifications and turn them ON.');
      }
    });
  }

  function sendSystemNotification(title, body) {
    if (!('Notification' in window)) return Promise.resolve(false);
    if (Notification.permission !== 'granted') return Promise.resolve(false);

    const options = {
      body,
      icon: 'icon-v3-192.png',
      badge: 'badge-96.png',
      vibrate: [250, 100, 250, 100, 300],
      tag: 'event-reminder-' + Date.now(),
      renotify: true,
      requireInteraction: true
    };

    if ('serviceWorker' in navigator) {
      return navigator.serviceWorker.ready.then((reg) => {
        return reg.showNotification(title, options).then(() => true);
      }).catch(err => {
        console.warn('SW showNotification error:', err);
        try {
          new Notification(title, options);
          return true;
        } catch (e) {
          return false;
        }
      });
    } else {
      try {
        new Notification(title, options);
        return Promise.resolve(true);
      } catch (e) {
        return Promise.resolve(false);
      }
    }
  }

  function updateNotificationUI() {
    const bellIcon = document.getElementById('notifyBellIcon');
    const modalBtn = document.getElementById('modalNotifyBtn');
    const isGranted = NATIVE ? nativeAllowed : ('Notification' in window) && Notification.permission === 'granted';

    if (isGranted) {
      bellIcon.className = 'fa-solid fa-bell text-xs text-amber-600';
      if (modalBtn) {
        modalBtn.textContent = 'Enabled ✓';
        modalBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-700 text-cream-50 touch-btn';
      }
    } else {
      bellIcon.className = 'fa-regular fa-bell text-xs text-coffee-600';
      if (modalBtn) {
        modalBtn.textContent = 'Enable Alerts';
        modalBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-coffee-800 text-cream-50 touch-btn';
      }
    }
  }

  // --- Background reminder support (shared IndexedDB so the service worker can read events) ---
  function openReminderDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('progress-reminders', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function idbGet(key) {
    return openReminderDB().then(db => new Promise((resolve) => {
      const r = db.transaction('kv').objectStore('kv').get(key);
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => resolve(undefined);
    })).catch(() => undefined);
  }

  function idbSet(key, value) {
    return openReminderDB().then(db => new Promise((resolve) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    })).catch(() => false);
  }

  // Copy events to the shared store and ask the browser to wake the service worker periodically
  function syncRemindersToWorker() {
    if (!('indexedDB' in window)) return;
    idbSet('events', JSON.parse(JSON.stringify(trackerData.dayEvents || {})));
    idbSet('settings', { soundEnabled: trackerData.soundEnabled });
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(async (reg) => {
        try {
          if (reg.periodicSync) {
            await reg.periodicSync.register('check-reminders', { minInterval: 15 * 60 * 1000 });
          }
        } catch (e) {}
        if (reg.active) reg.active.postMessage({ type: 'check-reminders' });
      }).catch(() => {});
    }
  }

  // Mark events the service worker already notified about so they are not repeated
  async function applyWorkerNotifiedFlags() {
    const ids = await idbGet('notified');
    if (!Array.isArray(ids) || ids.length === 0) return;
    let changed = false;
    Object.values(trackerData.dayEvents || {}).forEach(list => {
      list.forEach(evt => {
        if (ids.includes(evt.id) && !evt.notified) {
          evt.notified = true;
          changed = true;
        }
      });
    });
    if (changed) saveData();
  }

  // --- 1-Hour Reminder Checker Loop ---
  function checkUpcomingEventReminders() {
    const today = new Date();
    const todayKey = getDayDateKey(today);
    const events = trackerData.dayEvents[todayKey] || [];

    const now = new Date();
    let nextUpcomingEvent = null;
    let minTimeDiff = Infinity;

    events.forEach(evt => {
      if (evt.completed || !evt.time) return;

      const [hours, minutes] = evt.time.split(':').map(Number);
      const eventTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes, 0);
      const diffMs = eventTime - now;
      const diffMinutes = Math.floor(diffMs / (60 * 1000));

      // Trigger 1-hour before notification (between 0 and 60 minutes)
      if (diffMinutes <= 60 && diffMinutes >= 0) {
        if (!evt.notified && evt.alertOneHour !== false) {
          if (('Notification' in window) && Notification.permission === 'granted') {
            sendSystemNotification(
              `⏰ 1-Hour Reminder: ${evt.title}`,
              `Event starts in ${diffMinutes} minutes (at ${formatTimeDisplay(evt.time)})!`
            );
            evt.notified = true;
            saveData();
            playAlertChime();
            if (navigator.vibrate) {
              try { navigator.vibrate([200, 100, 200, 100, 300]); } catch (e) {}
            }
          }
        }

        // Track closest upcoming event for in-app banner (only if not dismissed by user)
        if (diffMinutes < minTimeDiff && !dismissedReminderIds.has(evt.id)) {
          minTimeDiff = diffMinutes;
          nextUpcomingEvent = { evt, diffMinutes };
        }
      }
    });

    // In-App Glowing Banner
    const banner = document.getElementById('upcomingReminderBanner');
    const bannerTitle = document.getElementById('upcomingReminderTitle');

    if (nextUpcomingEvent) {
      currentActiveBannerEventId = nextUpcomingEvent.evt.id;
      window.currentActiveBannerEventId = currentActiveBannerEventId;
      bannerTitle.textContent = `${nextUpcomingEvent.evt.title} at ${formatTimeDisplay(nextUpcomingEvent.evt.time)} (in ${nextUpcomingEvent.diffMinutes} mins)`;
      banner.classList.remove('hidden');
    } else {
      currentActiveBannerEventId = null;
      window.currentActiveBannerEventId = null;
      banner.classList.add('hidden');
    }
  }

  // --- Phone Calendar Alert ---
  // A closed web app cannot run timers, so the phone's calendar does the reminding.
  // iPhone gets a calendar file with a built-in 1-hour alarm. Other phones open
  // Google Calendar, which applies your default notification time to the event.
  window.openEventCalendar = function (eventId, dateKey) {
    const evt = (trackerData.dayEvents[dateKey] || []).find(e => e.id === eventId);
    if (!evt || !evt.time) return;

    const [year, month, day] = dateKey.split('-').map(Number);
    const [hours, minutes] = evt.time.split(':').map(Number);
    const start = new Date(year, month - 1, day, hours, minutes);
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const stamp = d => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (!isApple) {
      window.open('https://calendar.google.com/calendar/render?action=TEMPLATE' +
        `&text=${encodeURIComponent(evt.title)}&dates=${stamp(start)}/${stamp(end)}` +
        `&details=${encodeURIComponent('Added from Progress')}`, '_blank');
      return;
    }

    const title = evt.title.replace(/[\\;,]/g, '\\$&');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Progress//EN',
      'BEGIN:VEVENT', `UID:${eventId}@progress`, `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:${title}`,
      'BEGIN:VALARM', 'TRIGGER:-PT60M', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');

    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    link.download = 'reminder.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // --- Android App (APK) ---
  // Inside the installed app, Android itself holds the alarm, so it rings with the app closed.
  // In a normal browser NATIVE is null and nothing in this section runs.
  const NATIVE = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()
    ? window.Capacitor.Plugins : null;
  const CHANNEL_ID = 'event-reminders';
  let nativeAllowed = false;
  let nativeQueue = Promise.resolve();
  let nativeTimer = null;

  function notificationId(text) {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (Math.imul(h, 31) + text.charCodeAt(i)) | 0;
    return (Math.abs(h) % 2000000000) + 1;
  }

  async function syncNativeAlarms() {
    const LN = NATIVE.LocalNotifications;
    nativeAllowed = (await LN.checkPermissions()).display === 'granted';
    updateNotificationUI();
    if (!nativeAllowed) return;

    await LN.createChannel({ id: CHANNEL_ID, name: 'Event reminders', importance: 5, visibility: 1, vibration: true });
    const pending = (await LN.getPending()).notifications;
    if (pending.length) await LN.cancel({ notifications: pending.map(n => ({ id: n.id })) });

    // Events added less than 1 hour ahead are alerted once, straight away.
    let lateSent = [];
    try { lateSent = JSON.parse(localStorage.getItem('progress_late_alerts')) || []; } catch (e) {}

    const now = Date.now();
    const list = [];
    Object.entries(trackerData.dayEvents || {}).forEach(([dateKey, events]) => {
      events.forEach(evt => {
        if (evt.completed || !evt.time || evt.alertOneHour === false) return;
        const start = new Date(`${dateKey}T${evt.time}:00`).getTime();
        if (!(start > now)) return;
        let at = start - 60 * 60 * 1000;
        if (at <= now + 2000) {
          const key = `${evt.id}@${start}`;
          if (lateSent.includes(key)) return;
          lateSent.push(key);
          at = now + 5000;
        }
        list.push({
          id: notificationId(evt.id),
          title: `⏰ ${evt.title}`,
          body: `Starts at ${formatTimeDisplay(evt.time)}`,
          channelId: CHANNEL_ID,
          schedule: { at: new Date(at), allowWhileIdle: true }
        });
      });
    });

    // Habit reminders at the chosen time, for the next 30 days. Ticked days stay quiet.
    trackerData.goals.filter(g => g.remindAt).forEach(goal => {
      const [hour, minute] = goal.remindAt.split(':').map(Number);
      for (let ahead = 0; ahead < 30; ahead++) {
        const at = new Date();
        at.setDate(at.getDate() + ahead);
        at.setHours(hour, minute, 0, 0);
        const index = (at.getDay() + 6) % 7;
        if (at.getTime() <= now || !isScheduled(goal, index)) continue;
        if (((trackerData.logs[getWeekKey(at)] || {})[goal.id] || [])[index] === 1) continue;
        list.push({
          id: notificationId(`${goal.id}:time@${getDayDateKey(at)}`),
          title: goal.name,
          body: 'Time for your habit.',
          channelId: CHANNEL_ID,
          schedule: { at, allowWhileIdle: true }
        });
      }
    });

    // Fixed-day habits: the evening before, for the next 12 weeks.
    trackerData.goals.filter(g => hasFixedDays(g) && g.remindBefore !== false).forEach(goal => {
      for (let ahead = 1; ahead <= 84; ahead++) {
        const day = new Date();
        day.setDate(day.getDate() + ahead);
        if (!goal.days.includes((day.getDay() + 6) % 7)) continue;
        const at = new Date(day);
        at.setDate(at.getDate() - 1);
        const [beforeHour, beforeMinute] = (goal.beforeAt || '18:00').split(':').map(Number);
        at.setHours(beforeHour, beforeMinute, 0, 0);
        if (at.getTime() <= now) continue;
        list.push({
          id: notificationId(`${goal.id}@${getDayDateKey(day)}`),
          title: `Tomorrow: ${goal.name}`,
          body: `Planned for ${DAY_SHORT[(day.getDay() + 6) % 7]}, ${formatShortDate(day)}.`,
          channelId: CHANNEL_ID,
          schedule: { at, allowWhileIdle: true }
        });
      }
    });

    list.push(...collegeAlarms(now), ...examAlarms(now));

    list.sort((a, b) => a.schedule.at - b.schedule.at);
    if (list.length) await LN.schedule({ notifications: list.slice(0, 400) });
    localStorage.setItem('progress_late_alerts', JSON.stringify(lateSent.slice(-100)));
  }

  function scheduleNativeSync() {
    clearTimeout(nativeTimer);
    nativeTimer = setTimeout(() => {
      nativeQueue = nativeQueue.then(syncNativeAlarms).catch(err => console.warn('Alarm sync failed', err));
    }, 300);
  }

  async function enableNativeAlerts() {
    const result = await NATIVE.LocalNotifications.requestPermissions();
    if (result.display !== 'granted') {
      alert('Notifications are off. Open phone Settings > Apps > Progress > Notifications and turn them on.');
    }
    scheduleNativeSync();
  }

  async function testNativeAlert() {
    const LN = NATIVE.LocalNotifications;
    if ((await LN.checkPermissions()).display !== 'granted') return enableNativeAlerts();
    await LN.createChannel({ id: CHANNEL_ID, name: 'Event reminders', importance: 5, visibility: 1, vibration: true });
    await LN.schedule({ notifications: [{
      id: 2000000001, title: '⏰ Test reminder', body: 'Alerts are working.',
      channelId: CHANNEL_ID, schedule: { at: new Date(Date.now() + 60000), allowWhileIdle: true }
    }] });
    alert('Close the app now. The test notification should arrive in 1 minute.');
  }

  async function shareBackup(fileName, text) {
    try {
      const { uri } = await NATIVE.Filesystem.writeFile({ path: fileName, data: text, directory: 'CACHE', encoding: 'utf8' });
      await NATIVE.Share.share({ title: fileName, files: [uri] });
    } catch (err) {
      if (!/cancel/i.test(err.message || '')) alert('Could not share the backup: ' + err.message);
    }
  }

  function setUpNativeScreen() {
    const style = document.createElement('style');
    style.textContent = 'body{padding-top:var(--safe-area-inset-top,env(safe-area-inset-top))}[title="Add to phone calendar"]{display:none}';
    document.head.appendChild(style);
    const label = document.querySelector('#newEventAlertCheckbox + span');
    if (label) label.textContent = 'Alert 1h before';
    const hint = document.getElementById('addEventForm').previousElementSibling;
    if (hint) hint.textContent = 'Events with the alert ticked notify you 1 hour before.';
    enableNativeAlerts();
  }

  // --- College: timetable and academic calendar (NIT Warangal, Spring 2026-27, ME IV-B) ---
  // Starting timetable. Once you add, edit or delete a class, your own list is saved instead.
  // day: 1 = Monday ... 6 = Saturday
  const DEFAULT_CLASSES = [
    [1, '12:05', '13:00', 'Fuel Cell Technology'],
    [2, '11:05', '12:00', 'Project Management'],
    [2, '14:00', '14:55', 'Fuel Cell Technology'],
    [3, '09:00', '09:55', 'Fuel Cell Technology'],
    [3, '14:00', '14:55', 'Project Management'],
    [4, '10:00', '10:55', 'Project Management']
  ].map(([day, start, end, name], i) => ({ id: `class_default_${i}`, day, start, end, name, room: 'B 313' }));
  const CLASS_COLOURS = ['#B7791F', '#6B5CA5', '#B4536A', '#2F7F78', '#4B5563'];

  const myClasses = () => trackerData.classes || DEFAULT_CLASSES;
  const classesOn = day => myClasses().filter(c => c.day === day).sort((a, b) => a.start.localeCompare(b.start));

  function classColour(name) {
    if (name === 'Project Management') return '#3B6EA8';
    if (name === 'Fuel Cell Technology') return '#4F7F52';
    let sum = 0;
    for (const ch of name) sum += ch.charCodeAt(0);
    return CLASS_COLOURS[sum % CLASS_COLOURS.length];
  }

  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const CLASSWORK = ['2026-12-18', '2027-03-30'];
  // Days that follow another weekday's timetable.
  const FOLLOWS = {
    '2026-12-19': 1, '2026-12-26': 2, '2027-01-02': 3, '2027-01-09': 4, '2027-01-16': 5, '2027-01-23': 4,
    '2027-02-27': 2, '2027-03-01': 5, '2027-03-13': 4, '2027-03-20': 3, '2027-03-27': 5
  };
  const HOLIDAYS = {
    '2026-12-25': 'Christmas', '2027-01-14': 'Makar Sankranti', '2027-01-26': 'Republic Day', '2027-03-10': 'Id-ul-Fitr',
    '2027-03-23': 'Holi', '2027-03-26': 'Good Friday', '2027-04-19': 'Mahavir Jayanti'
  };
  // [start, end, title, kind, stops classes]
  const ACADEMIC = [
    ['2026-12-18', '2026-12-18', 'Classwork begins', 'info'],
    ['2026-12-24', '2026-12-24', 'Last date for registration', 'info'],
    ['2027-01-28', '2027-02-04', 'Mid-semester exams', 'exam', true],
    ['2027-02-05', '2027-02-05', 'Sports Day', 'event'],
    ['2027-02-12', '2027-02-12', 'Mid-sem answer script verification', 'info'],
    ['2027-02-13', '2027-02-14', 'CURA', 'event'],
    ['2027-03-05', '2027-03-06', 'Spring Spree', 'event', true],
    ['2027-03-27', '2027-03-27', 'Farewell Day', 'event'],
    ['2027-03-30', '2027-03-30', 'Last working day', 'info'],
    ['2027-04-01', '2027-04-08', 'End-semester exams', 'exam', true],
    ['2027-04-12', '2027-04-14', 'End-sem answer script verification', 'info'],
    ['2027-04-12', '2027-07-09', 'Summer vacation', 'event'],
    ['2027-04-30', '2027-04-30', 'Spring semester results', 'info'],
    ['2027-05-03', '2027-05-09', 'Registration: summer courses and makeup exams', 'info'],
    ['2027-05-10', '2027-05-10', 'Summer classwork begins', 'info'],
    ['2027-06-03', '2027-06-25', 'Makeup exams', 'exam'],
    ['2027-07-12', '2027-07-18', 'Autumn semester fee and registration', 'info'],
    ['2027-07-19', '2027-07-19', 'Autumn semester begins', 'info']
  ];
  const KIND_ICON = { exam: '📝', holiday: '🎉', event: '🎪', info: '📌', saturday: '🔁' };

  const dateFromKey = key => new Date(`${key}T00:00:00`);
  const niceDate = key => dateFromKey(key).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const daysBetween = (from, to) => Math.round((dateFromKey(to) - dateFromKey(from)) / 86400000);

  // One-off extra classes, shaped like timetable classes so they show everywhere.
  function extrasOn(date) {
    return ((trackerData.attendance || {}).extras || []).filter(x => x.date === date).map(x => {
      let end = x.end || '';
      if (!end && x.start) {
        const [h, m] = x.start.split(':').map(Number);
        const minutes = Math.min(h * 60 + m + 55, 1439);
        end = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
      }
      return { id: x.id, name: x.name, start: x.start || '', end, room: x.room || '', count: x.count || 1, extra: true, missed: x.status === 'missed' };
    });
  }

  // Everything the college has planned for one date.
  function collegeDay(key) {
    const weekday = dateFromKey(key).getDay();
    const events = ACADEMIC.filter(e => key >= e[0] && key <= e[1] && e[3] !== 'info' && e[2] !== 'Summer vacation' || key === e[0] && e[3] === 'info');
    const stop = events.find(e => e[4]);
    const holiday = HOLIDAYS[key];
    const follows = FOLLOWS[key];
    const inTerm = key >= CLASSWORK[0] && key <= CLASSWORK[1];
    const regular = inTerm && !holiday && !stop ? classesOn(follows || weekday) : [];
    const classes = [...regular, ...extrasOn(key)].sort((a, b) => a.start.localeCompare(b.start));
    const notes = [];
    if (holiday) notes.push(`${KIND_ICON.holiday} Holiday: ${holiday}`);
    events.forEach(e => notes.push(`${KIND_ICON[e[3]]} ${e[2]}`));
    if (follows && regular.length) notes.push(`${KIND_ICON.saturday} Follows ${WEEKDAYS[follows]}'s timetable`);
    return { classes, notes, holiday, follows };
  }

  function classRow(c, editable) {
    return `<div class="flex items-center gap-2.5 py-1.5">
      <span class="w-1.5 self-stretch rounded-full shrink-0" style="background-color:${classColour(c.name)}"></span>
      <div class="min-w-0 flex-1">
        <p class="text-xs font-extrabold text-coffee-900 break-words">${escapeText(c.name)}</p>
        <p class="text-[10px] font-bold text-coffee-500">${c.start ? `${formatTimeDisplay(c.start)} - ${formatTimeDisplay(c.end)}` : ''}${c.room ? ' · ' + escapeText(c.room) : ''}${c.extra ? `${c.start ? ' · ' : ''}Extra class` : ''}${editable === true && c.count > 1 ? ` · Counts as ${c.count}` : ''}</p>
      </div>
      ${editable === true ? `
      <button type="button" data-edit-class="${c.id}" class="p-2 text-coffee-500 touch-btn" aria-label="Edit class"><i class="fa-solid fa-pen text-xs"></i></button>
      <button type="button" data-delete-class="${c.id}" class="p-2 text-coffee-400 touch-btn" aria-label="Delete class"><i class="fa-solid fa-trash-can text-xs"></i></button>` : ''}
    </div>`;
  }

  function nextClass() {
    const now = new Date();
    for (let ahead = 0; ahead < 45; ahead++) {
      const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ahead);
      const key = getDayDateKey(day);
      const found = collegeDay(key).classes.find(c => new Date(`${key}T${c.end}:00`) > now);
      if (found) return { key, ahead, start: found.start, name: found.name };
    }
    return null;
  }

  function renderCollegeCard() {
    const next = nextClass();
    const when = next && (next.ahead === 0 ? 'Today' : next.ahead === 1 ? 'Tomorrow' : niceDate(next.key));
    const ongoing = next && next.ahead === 0 && new Date(`${next.key}T${next.start}:00`) <= new Date();
    document.getElementById('collegeNext').textContent = next
      ? `${ongoing ? 'Now' : when + ' ' + formatTimeDisplay(next.start)} · ${next.name}`
      : 'No classes coming up';

    const counted = attendanceStats().filter(s => s.held);
    document.getElementById('collegeAttendance').innerHTML = counted.map(s => `
      <span class="inline-block mr-2 text-[10px] font-extrabold" style="color:${s.percent < 80 ? '#E5484D' : '#1F9D5B'}">${escapeText(s.name.split(' ').map(w => w[0]).join(''))} ${s.percent}%</span>`).join('');

    document.getElementById('collegeExamLines').innerHTML = activeExams().map(item => `
      <span class="flex justify-between gap-2 text-[10px] font-bold text-coffee-600 mt-0.5">
        <span class="min-w-0 break-words">${item.icon} ${escapeText(item.label)}${item.time ? ' · ' + formatTimeDisplay(item.time) : ''}</span>
        <span class="shrink-0 text-caramel-600">${whenLeft(item)}</span>
      </span>`).join('');
  }

  function renderDayClasses(dateKey) {
    const day = collegeDay(dateKey);
    const mine = myExams().filter(i => i.date === dateKey)
      .map(i => `🎯 ${escapeText(examLabel(i))}${i.time ? ' at ' + formatTimeDisplay(i.time) : ''}`);
    document.getElementById('dayCollegeNotes').innerHTML = [...mine, ...day.notes].map(n => `<p class="text-[11px] font-bold text-coffee-800 mb-1">${n}</p>`).join('');
    document.getElementById('dayClassList').innerHTML = day.classes.length
      ? day.classes.map(c => classRow(c) + attendanceButtons(dateKey, c)).join('')
      : '<p class="text-xs text-coffee-400 italic py-1">No classes.</p>';
  }

  function renderCollegeSheet() {
    const today = getDayDateKey(new Date());
    renderWeek();
    renderAttendanceTab();
    renderOfficialTimetable();
    const nowKey = getDayDateKey(new Date());
    calPicked = nowKey >= '2026-12-01' && nowKey <= '2027-07-31' ? nowKey : '2026-12-18';
    calMonth = calPicked.slice(0, 7);
    renderCalendar();

    const upcoming = [
      ...ACADEMIC.map(e => ({ start: e[0], end: e[1], title: e[2], kind: e[3] })),
      ...Object.entries(HOLIDAYS).map(([date, name]) => ({ start: date, end: date, title: name, kind: 'holiday' })),
      ...Object.entries(FOLLOWS).map(([date, d]) => ({ start: date, end: date, title: `${WEEKDAYS[d]} timetable (compensatory)`, kind: 'saturday' }))
    ].filter(e => e.end >= today).sort((a, b) => a.start.localeCompare(b.start));
    document.getElementById('collegeDates').innerHTML = upcoming.map(e => `
      <div class="flex items-start gap-2 py-1.5 border-b border-cream-200 last:border-0">
        <span class="shrink-0">${KIND_ICON[e.kind]}</span>
        <div class="min-w-0">
          <p class="text-xs font-bold text-coffee-900">${e.title}</p>
          <p class="text-[10px] font-bold text-coffee-500">${niceDate(e.start)}${e.end !== e.start ? ' to ' + niceDate(e.end) : ''}</p>
        </div>
      </div>`).join('');

    renderMyExams();

    const prefs = trackerData.college || {};
    document.getElementById('classAlertToggle').checked = prefs.classAlerts !== false;
    document.getElementById('dateAlertToggle').checked = prefs.dateAlerts !== false;
    document.querySelectorAll('.college-alert').forEach(row => row.classList.toggle('hidden', !NATIVE));
  }

  // Notifications: 10 minutes before class, and 6 PM before exams, holidays and working Saturdays.
  function collegeAlarms(now) {
    const prefs = trackerData.college || {};
    const list = [];
    for (let ahead = 0; ahead < 45; ahead++) {
      const day = new Date();
      day.setDate(day.getDate() + ahead);
      const key = getDayDateKey(day);
      if (prefs.classAlerts !== false && ahead < 14) {
        collegeDay(key).classes.forEach(c => {
          const at = new Date(new Date(`${key}T${c.start}:00`).getTime() - 10 * 60 * 1000);
          if (!(at.getTime() > now)) return;
          list.push({
            id: notificationId(`class:${key}:${c.id}`),
            title: `${c.name} in 10 minutes`,
            body: `${formatTimeDisplay(c.start)}${c.room ? ' · ' + c.room : ''}`,
            channelId: CHANNEL_ID, schedule: { at, allowWhileIdle: true }
          });
        });
      }
      if (prefs.dateAlerts !== false) {
        const info = collegeDay(key);
        const exam = ACADEMIC.find(e => e[3] === 'exam' && e[0] === key);
        const title = exam ? `Tomorrow: ${exam[2]} begin`
          : info.holiday ? `Tomorrow is a holiday: ${info.holiday}`
          : info.follows && info.classes.length ? `Tomorrow: ${WEEKDAYS[info.follows]} timetable` : '';
        const at = new Date(day);
        at.setDate(at.getDate() - 1);
        at.setHours(18, 0, 0, 0);
        if (!title || at.getTime() <= now) continue;
        list.push({ id: notificationId(`college:${key}`), title, body: niceDate(key), channelId: CHANNEL_ID, schedule: { at, allowWhileIdle: true } });
      }
    }
    return list;
  }

  // --- My exams: government exam dates added by hand ---
  const EXAM_TYPES = { exam: ['📝', 'Exam'], apply: ['✍️', 'Last date to apply'], admit: ['🎫', 'Admit card'], result: ['🏆', 'Result'] };
  const escapeText = text => String(text).replace(/[&<>"']/g, ch => `&#${ch.charCodeAt(0)};`);
  const myExams = () => [...(trackerData.myExams || [])].sort((a, b) => a.date.localeCompare(b.date));
  const examLabel = item => item.type === 'exam' ? item.name : `${item.name}: ${EXAM_TYPES[item.type][1]}`;
  const daysLeft = date => {
    const days = daysBetween(getDayDateKey(new Date()), date);
    return days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : days > 0 ? `in ${days} days` : 'Over';
  };

  // Every exam that is not over yet: college exams plus your own dates.
  function activeExams() {
    const today = getDayDateKey(new Date());
    const college = ACADEMIC.filter(e => e[3] === 'exam' && e[2] !== 'Makeup exams' && e[1] >= today)
      .map(e => ({ date: e[0], end: e[1], label: e[2], icon: '🎓' }));
    const mine = myExams().filter(i => i.date >= today)
      .map(i => ({ ...i, end: i.date, label: examLabel(i), icon: EXAM_TYPES[i.type][0], own: true }));
    return [...college, ...mine].sort((a, b) => a.date.localeCompare(b.date));
  }

  const whenLeft = item => item.date <= getDayDateKey(new Date()) && item.end > item.date ? 'On now' : daysLeft(item.date);
  const shortDateTime = value => `${niceDate(value.slice(0, 10))}, ${formatTimeDisplay(value.slice(11, 16))}`;

  function examRow(item) {
    return `<div class="flex items-center gap-2 py-2 border-b border-cream-200 last:border-0">
      <span class="shrink-0">${item.icon}</span>
      <div class="min-w-0 flex-1">
        <p class="text-xs font-extrabold text-coffee-900 break-words">${escapeText(item.label)}</p>
        <p class="text-[10px] font-bold text-coffee-500">${niceDate(item.date)} ${item.date.slice(0, 4)}${item.end !== item.date ? ' to ' + niceDate(item.end) : ''}${item.time ? ' · ' + formatTimeDisplay(item.time) : ''}</p>
        ${item.remindAt ? `<p class="text-[10px] font-bold text-caramel-600">⏰ My reminder: ${shortDateTime(item.remindAt)}</p>` : ''}
        <p class="text-[10px] font-extrabold text-caramel-600">${whenLeft(item)}</p>
      </div>
      ${item.own ? `
      <button type="button" data-edit-exam="${item.id}" class="p-2 text-coffee-500 touch-btn" aria-label="Edit"><i class="fa-solid fa-pen text-xs"></i></button>
      <button type="button" data-delete-exam="${item.id}" class="p-2 text-coffee-400 touch-btn" aria-label="Delete"><i class="fa-solid fa-trash-can text-xs"></i></button>` : ''}
    </div>`;
  }

  function renderMyExams() {
    const today = getDayDateKey(new Date());
    const past = myExams().filter(i => i.date < today)
      .map(i => ({ ...i, end: i.date, label: examLabel(i), icon: EXAM_TYPES[i.type][0], own: true }));
    document.getElementById('myExamList').innerHTML = activeExams().map(examRow).join('') || '<p class="text-xs text-coffee-400 italic py-1">No active exams.</p>';
    document.getElementById('pastExamBox').classList.toggle('hidden', !past.length);
    document.getElementById('pastExamList').innerHTML = past.map(examRow).join('');
  }

  // Alerts at 6 PM a week, 3 days and 1 day before, and at 7 AM on the day itself.
  function examAlarms(now) {
    const list = [];
    myExams().forEach(item => {
      const own = item.remindAt ? new Date(item.remindAt) : null;
      if (own && own.getTime() > now) {
        list.push({
          id: notificationId(`exam:${item.id}:own`),
          title: `Reminder: ${examLabel(item)}`,
          body: `${niceDate(item.date)}${item.time ? ' at ' + formatTimeDisplay(item.time) : ''}`,
          channelId: CHANNEL_ID, schedule: { at: own, allowWhileIdle: true }
        });
      }
      [[7, 18, 'In 1 week'], [3, 18, 'In 3 days'], [1, 18, 'Tomorrow'], [0, 7, 'Today']].forEach(([before, hour, lead]) => {
        const at = dateFromKey(item.date);
        at.setDate(at.getDate() - before);
        at.setHours(hour, 0, 0, 0);
        if (at.getTime() <= now) return;
        list.push({
          id: notificationId(`exam:${item.id}:${before}`),
          title: `${lead}: ${examLabel(item)}`,
          body: `${niceDate(item.date)}${item.time ? ' at ' + formatTimeDisplay(item.time) : ''}`,
          channelId: CHANNEL_ID, schedule: { at, allowWhileIdle: true }
        });
      });
    });
    return list;
  }

  let editingExamId = null;

  function resetExamForm() {
    editingExamId = null;
    document.getElementById('addExamForm').reset();
    document.getElementById('examSubmit').textContent = '+ Add date';
    document.getElementById('examCancel').classList.add('hidden');
  }

  function saveExams(list) {
    trackerData.myExams = list;
    saveData();
    renderMyExams();
    renderCollegeCard();
  }

  function setUpMyExams() {
    const field = id => document.getElementById(id);
    field('addExamForm').addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: editingExamId || 'exam_' + Date.now(),
        name: field('examName').value.trim(),
        date: field('examDate').value,
        type: field('examType').value,
        time: field('examTime').value,
        remindAt: field('examRemind').value
      };
      if (!item.name || !item.date) return;
      if (item.remindAt && new Date(item.remindAt) <= new Date()) {
        alert('The reminder time has already passed. Pick a later one.');
        return;
      }
      const list = (trackerData.myExams || []).filter(i => i.id !== item.id);
      resetExamForm();
      saveExams([...list, item]);
    });
    field('examCancel').addEventListener('click', resetExamForm);
    field('tabExams').addEventListener('click', e => {
      const edit = e.target.closest('[data-edit-exam]');
      const remove = e.target.closest('[data-delete-exam]');
      if (edit) {
        const item = myExams().find(i => i.id === edit.dataset.editExam);
        editingExamId = item.id;
        field('examName').value = item.name;
        field('examType').value = item.type;
        field('examDate').value = item.date;
        field('examTime').value = item.time || '';
        field('examRemind').value = item.remindAt || '';
        field('examSubmit').textContent = 'Save changes';
        field('examCancel').classList.remove('hidden');
        field('addExamForm').scrollIntoView({ block: 'center' });
      } else if (remove && confirm('Delete this date?')) {
        if (editingExamId === remove.dataset.deleteExam) resetExamForm();
        saveExams((trackerData.myExams || []).filter(i => i.id !== remove.dataset.deleteExam));
      }
    });
  }

  // --- Adding and editing classes ---
  let editingClassId = null;

  function renderWeek() {
    document.getElementById('collegeWeek').innerHTML = [1, 2, 3, 4, 5, 6]
      .filter(d => d < 6 || classesOn(d).length)
      .map(d => `
      <div class="border-b border-cream-200 last:border-0 py-1.5">
        <p class="text-[10px] font-extrabold uppercase tracking-wider text-caramel-600">${WEEKDAYS[d]}</p>
        ${classesOn(d).map(c => classRow(c, true)).join('') || '<p class="text-xs text-coffee-400 italic py-1">No classes.</p>'}
      </div>`).join('');
  }

  function resetClassForm() {
    editingClassId = null;
    document.getElementById('addClassForm').reset();
    document.getElementById('classSubmit').textContent = '+ Add class';
    document.getElementById('classCancel').classList.add('hidden');
  }

  function saveClasses(list) {
    trackerData.classes = list;
    saveData();
    renderWeek();
    renderCollegeCard();
    renderAttendanceTab();
  }

  function setUpClasses() {
    const field = id => document.getElementById(id);
    field('addClassForm').addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: editingClassId || 'class_' + Date.now(),
        name: field('className').value.trim(),
        day: Number(field('classDay').value),
        start: field('classStart').value,
        end: field('classEnd').value,
        room: field('classRoom').value.trim(),
        count: Number(field('classCount').value)
      };
      if (!item.name || !item.start || !item.end) return;
      if (item.end <= item.start) {
        alert('The end time must be after the start time.');
        return;
      }
      const list = [...myClasses()];
      const index = list.findIndex(c => c.id === item.id);
      if (index < 0) list.push(item);
      else list[index] = item;
      resetClassForm();
      saveClasses(list);
    });
    field('classCancel').addEventListener('click', resetClassForm);
    field('collegeWeek').addEventListener('click', e => {
      const edit = e.target.closest('[data-edit-class]');
      const remove = e.target.closest('[data-delete-class]');
      if (edit) {
        const c = myClasses().find(x => x.id === edit.dataset.editClass);
        editingClassId = c.id;
        field('className').value = c.name;
        field('classDay').value = c.day;
        field('classStart').value = c.start;
        field('classEnd').value = c.end;
        field('classRoom').value = c.room || '';
        field('classCount').value = c.count || 1;
        field('classSubmit').textContent = 'Save class';
        field('classCancel').classList.remove('hidden');
        field('addClassForm').scrollIntoView({ block: 'center' });
      } else if (remove && confirm('Delete this class?')) {
        if (editingClassId === remove.dataset.deleteClass) resetClassForm();
        saveClasses(myClasses().filter(x => x.id !== remove.dataset.deleteClass));
      }
    });
  }

  // --- Tabs and the full-screen document viewer ---
  function setUpCollegeTabs() {
    const tabs = document.querySelectorAll('[data-college-tab]');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.className = `flex-1 min-w-0 px-0.5 py-2 rounded-xl text-[11px] font-bold border touch-btn ${on ? 'bg-coffee-800 border-coffee-800 text-cream-50' : 'bg-white border-cream-300 text-coffee-800'}`;
        document.getElementById(t.dataset.collegeTab).classList.toggle('hidden', !on);
      });
      document.getElementById('collegeScroll').scrollTop = 0;
    }));
    tabs[0].click();

    const viewer = document.getElementById('docViewer');
    const image = document.getElementById('docImage');
    let zoom = 100;
    const setZoom = value => {
      zoom = Math.min(400, Math.max(100, value));
      image.style.width = zoom + '%';
    };
    document.querySelectorAll('[data-doc]').forEach(button => button.addEventListener('click', () => {
      image.src = button.dataset.doc;
      setZoom(100);
      viewer.classList.remove('hidden');
    }));
    document.getElementById('docZoomIn').addEventListener('click', () => setZoom(zoom + 75));
    document.getElementById('docZoomOut').addEventListener('click', () => setZoom(zoom - 75));
    document.getElementById('docClose').addEventListener('click', () => viewer.classList.add('hidden'));
  }

  // --- Official timetable, drawn in the app (days across, periods down) ---
  const SUBJECTS = {
    PM:  { name: 'Project Management', code: 'ME465', colour: '#3B6EA8', faculty: 'Prof. Gangadharudu Talla' },
    FCT: { name: 'Fuel Cell Technology', code: 'ME471', colour: '#4F7F52', faculty: 'Prof. Satyanand Abraham' },
    SEM: { name: 'Seminar', code: 'ME498', colour: '#B7791F', faculty: 'Y. Ravi Kumar, R. Narasimha Rao, Satyanand Abraham' },
    PRJ: { name: 'Project Work', code: 'ME499', colour: '#6B5CA5', faculty: 'G. Nagasrinivasulu, B. Satish Ben, Shivraman' }
  };
  const PERIODS = ['09:00', '10:00', '11:05', '12:05', 'lunch', '14:00', '15:00', '16:05'];
  const OFFICIAL = {
    '12:05': { 1: 'FCT', 5: 'PRJ' }, '11:05': { 2: 'PM', 5: 'PRJ' }, '14:00': { 2: 'FCT', 3: 'PM' },
    '09:00': { 3: 'FCT' }, '10:00': { 4: 'PM', 5: 'PRJ' }, '15:00': { 1: 'SEM' }, '16:05': { 1: 'SEM' }
  };

  function renderOfficialTimetable() {
    const head = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']
      .map(d => `<div class="text-[10px] font-extrabold text-center text-coffee-600 py-1">${d}</div>`).join('');
    const rows = PERIODS.map(p => p === 'lunch'
      ? '<div class="text-[10px] font-bold text-center text-coffee-500 bg-cream-100 rounded-lg py-1" style="grid-column:1 / -1">Lunch 1:00 - 2:00</div>'
      : `<div class="text-[9px] font-bold text-coffee-500 flex items-center">${formatTimeDisplay(p).replace(/ [AP]M/, '')}</div>` +
        [1, 2, 3, 4, 5].map(d => {
          const id = (OFFICIAL[p] || {})[d];
          return id
            ? `<div class="h-9 rounded-lg flex items-center justify-center text-[10px] font-extrabold" style="background-color:${SUBJECTS[id].colour};color:#fff">${id}</div>`
            : '<div class="h-9 rounded-lg bg-cream-100"></div>';
        }).join('')).join('');
    document.getElementById('officialGrid').innerHTML = head + rows;
    document.getElementById('officialLegend').innerHTML = Object.entries(SUBJECTS).map(([id, s]) => `
      <div class="flex gap-2 py-1.5 border-b border-cream-200 last:border-0">
        <span class="shrink-0 w-9 h-6 rounded-md text-[10px] font-extrabold flex items-center justify-center" style="background-color:${s.colour};color:#fff">${id}</span>
        <div class="min-w-0">
          <p class="text-xs font-extrabold text-coffee-900">${s.name} <span class="text-coffee-500">${s.code}</span></p>
          <p class="text-[10px] font-bold text-coffee-500">${s.faculty}</p>
        </div>
      </div>`).join('');
  }

  // --- Academic calendar, drawn month by month with the official colours ---
  const DAY_TYPES = {
    term: ['#FFE08A', 'Term start / end'], exam: ['#1FA85B', 'Exams'], reg: ['#A9C1EA', 'Registration'],
    holiday: ['#E5484D', 'Holiday'], off: ['#CBCBCB', 'No classwork'], comp: ['#F6C6A5', 'Working Saturday etc.']
  };
  const REGISTRATION = [['2026-12-12', '2026-12-17'], ['2027-05-03', '2027-05-09']];
  let calMonth = null;
  let calPicked = null;

  function dayType(key) {
    const weekday = dateFromKey(key).getDay();
    if (HOLIDAYS[key]) return 'holiday';
    if (FOLLOWS[key]) return 'comp';
    if (REGISTRATION.some(([a, b]) => key >= a && key <= b)) return 'reg';
    if (['2026-12-18', '2027-03-30', '2027-05-10'].includes(key)) return 'term';
    const weekend = weekday === 0 || weekday === 6;
    if (!weekend && ACADEMIC.some(e => e[3] === 'exam' && e[0] < '2027-05-01' && key >= e[0] && key <= e[1])) return 'exam';
    if (key === '2027-03-05' || (weekend && key >= CLASSWORK[0] && key <= '2027-05-02')) return 'off';
    return '';
  }

  function renderCalendar() {
    const [year, month] = calMonth.split('-').map(Number);
    const first = new Date(year, month - 1, 1);
    document.getElementById('calTitle').textContent = first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const today = getDayDateKey(new Date());
    let cells = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<div class="text-[10px] font-extrabold text-center text-coffee-500">${d}</div>`).join('');
    cells += '<div></div>'.repeat((first.getDay() + 6) % 7);
    for (let n = 1; n <= new Date(year, month, 0).getDate(); n++) {
      const key = `${calMonth}-${String(n).padStart(2, '0')}`;
      const type = dayType(key);
      const ink = type === 'exam' || type === 'holiday' ? '#fff' : '#1b1b1b';
      const ring = key === calPicked ? 'box-shadow:0 0 0 2px rgb(var(--coffee-900));' : '';
      cells += `<button type="button" data-cal-day="${key}" class="h-9 rounded-lg text-xs font-bold touch-btn ${type ? '' : 'bg-cream-100 text-coffee-900'}"
        style="${type ? `background-color:${DAY_TYPES[type][0]};color:${ink};` : ''}${ring}">${key === today ? `<u>${n}</u>` : n}</button>`;
    }
    document.getElementById('calGrid').innerHTML = cells;

    const info = collegeDay(calPicked);
    const extra = dayType(calPicked) === 'reg' ? ['📌 Registration'] : dayType(calPicked) === 'off' ? ['No classwork'] : [];
    const notes = [...extra, ...info.notes, ...myExams().filter(i => i.date === calPicked).map(i => `🎯 ${escapeText(examLabel(i))}`)];
    document.getElementById('calInfo').innerHTML = `<p class="text-xs font-extrabold text-coffee-900">${niceDate(calPicked)}</p>` +
      (notes.length ? notes : [info.classes.length ? `${info.classes.length} class${info.classes.length > 1 ? 'es' : ''}` : 'Nothing special'])
        .map(n => `<p class="text-[11px] font-bold text-coffee-600">${n}</p>`).join('');
  }

  function setUpCalendar() {
    document.getElementById('calLegend').innerHTML = Object.values(DAY_TYPES).map(([colour, label]) =>
      `<span class="inline-flex items-center gap-1 text-[10px] font-bold text-coffee-600"><span class="w-3 h-3 rounded" style="background-color:${colour}"></span>${label}</span>`).join('');
    const move = step => {
      const [y, m] = calMonth.split('-').map(Number);
      const next = getDayDateKey(new Date(y, m - 1 + step, 1)).slice(0, 7);
      if (next < '2026-12' || next > '2027-07') return;
      calMonth = next;
      calPicked = `${next}-01`;
      renderCalendar();
    };
    document.getElementById('calPrev').addEventListener('click', () => move(-1));
    document.getElementById('calNext').addEventListener('click', () => move(1));
    document.getElementById('calGrid').addEventListener('click', e => {
      const day = e.target.closest('[data-cal-day]');
      if (!day) return;
      calPicked = day.dataset.calDay;
      renderCalendar();
    });
  }

  // --- Attendance (80% minimum) ---
  // Classes held are counted from the timetable and academic calendar, so only exceptions are saved:
  // records  { "date|class|start": "missed" | "cancelled" }   extras  [{ id, date, name, status }]
  const attendance = () => ({ records: {}, extras: [], ...(trackerData.attendance || {}) });
  const sessionKey = (date, c) => `${date}|${c.name}|${c.start}`;
  // How many attendances a class is worth on a date
  const countOf = (date, c) => (attendance().counts || {})[sessionKey(date, c)] || c.count || 1;

  function setCount(date, c, value) {
    const data = attendance();
    const counts = { ...data.counts };
    if (value === (c.count || 1)) delete counts[sessionKey(date, c)];
    else counts[sessionKey(date, c)] = value;
    trackerData.attendance = { ...data, counts };
    saveData();
    renderCollegeCard();
  }

  const markOf = (records, date, c) => records[sessionKey(date, c)] || (c.missed ? 'missed' : '');

  function attendanceStats() {
    const { records } = attendance();
    const now = new Date();
    const today = getDayDateKey(now);
    const stats = {};
    const get = name => stats[name] || (stats[name] = { name, held: 0, missed: 0, total: 0, missedList: [], cancelledList: [], extraList: [] });
    myClasses().forEach(c => get(c.name));

    for (let day = dateFromKey(CLASSWORK[0]); getDayDateKey(day) <= CLASSWORK[1]; day.setDate(day.getDate() + 1)) {
      const date = getDayDateKey(day);
      collegeDay(date).classes.forEach(c => {
        const s = get(c.name);
        const mark = markOf(records, date, c);
        const over = c.end ? new Date(`${date}T${c.end}:00`) <= now : date <= today;
        const n = countOf(date, c);
        const entry = { date, c, mark, over, n };
        if (c.extra) s.extraList.push(entry);
        if (mark === 'cancelled') { s.cancelledList.push(entry); return; }
        s.total += n;
        if (mark === 'missed' || over) s.held += n;
        if (mark === 'missed') { s.missed += n; s.missedList.push(entry); }
      });
    }

    return Object.values(stats).map(s => {
      const attended = s.held - s.missed;
      const percent = s.held ? Math.floor((attended / s.held) * 1000) / 10 : 100;
      // 80% means at most 1 class in 5 can be missed.
      const canMiss = Math.floor(s.total / 5) - s.missed;
      const needed = Math.max(0, 5 * s.missed - s.held);
      return { ...s, attended, percent, canMiss, needed };
    });
  }

  function setMark(date, c, mark) {
    const data = attendance();
    const records = { ...data.records };
    if (mark) records[sessionKey(date, c)] = mark;
    else delete records[sessionKey(date, c)];
    trackerData.attendance = { ...data, records };
    saveData();
    renderCollegeCard();
  }

  // Missed / Cancelled buttons under a class in Day View
  function attendanceButtons(date, c) {
    if (date < CLASSWORK[0] || date > getDayDateKey(new Date())) return '';
    const mark = attendance().records[sessionKey(date, c)] || '';
    const button = (value, label, onStyle) => `
      <button type="button" data-mark="${value}" data-class="${c.id}" data-date="${date}" aria-pressed="${mark === value}"
        class="px-2.5 py-1 rounded-lg text-[10px] font-bold border touch-btn ${mark === value ? '' : 'border-cream-300 bg-cream-50 text-coffee-700'}"
        style="${mark === value ? onStyle : ''}">${label}</button>`;
    return `<div class="flex flex-wrap gap-1.5 pl-4 pb-1.5">
      ${button('missed', 'I missed it', 'background:#B4536A;border-color:#B4536A;color:#fff')}
      ${button('cancelled', 'Class cancelled', 'background:#4B5563;border-color:#4B5563;color:#fff')}
      ${mark === 'cancelled' ? '' : `<button type="button" data-cycle="${c.id}" data-date="${date}" title="Tap to change"
        class="px-2.5 py-1 rounded-lg text-[10px] font-bold border border-cream-300 bg-cream-50 text-coffee-700 touch-btn">Counts as ${countOf(date, c)} <i class="fa-solid fa-rotate text-[8px]"></i></button>`}
    </div>`;
  }

  let openSubject = '';

  // The dates behind one subject's numbers
  function subjectDetails(s) {
    const row = (entry, note, button) => `
      <div class="flex items-center gap-2 py-1 border-b border-cream-200 last:border-0">
        <p class="min-w-0 flex-1 text-[11px] font-bold text-coffee-900">${niceDate(entry.date)}${entry.c.start ? ' · ' + formatTimeDisplay(entry.c.start) : ''}
          <span class="text-coffee-500">${note}${entry.n > 1 ? ` · counts as ${entry.n}` : ''}</span></p>
        ${button}
      </div>`;
    const remove = (attribute, value, label) => `<button type="button" ${attribute}="${escapeText(value)}" class="p-2 text-coffee-400 touch-btn" aria-label="${label}"><i class="fa-solid fa-trash-can text-xs"></i></button>`;
    const section = (title, rows, empty) => !rows.length && !empty ? '' : `
      <p class="text-[10px] font-extrabold uppercase tracking-wider text-caramel-600 mt-2">${title} (${rows.length})</p>
      ${rows.join('') || `<p class="text-[11px] text-coffee-400 italic py-1">${empty}</p>`}`;
    const newest = list => [...list].sort((a, b) => b.date.localeCompare(a.date));

    return section('Missed on', newest(s.missedList).map(e => row(e, e.c.extra ? '· Extra class' : '',
        e.c.missed ? '' : remove('data-undo', sessionKey(e.date, e.c), 'I attended this'))), 'You have not missed any.') +
      section('Extra classes', newest(s.extraList).map(e => row(e,
        '· ' + (e.mark === 'cancelled' ? 'Cancelled' : e.mark === 'missed' ? 'Missed' : e.over ? 'Attended' : 'Coming up'),
        remove('data-remove-extra', e.c.id, 'Delete extra class'))), '') +
      section('Cancelled', newest(s.cancelledList).map(e => row(e, '', remove('data-undo', sessionKey(e.date, e.c), 'Not cancelled'))), '') +
      `<button type="button" data-add-extra="${escapeText(s.name)}" class="w-full mt-2 py-2 rounded-xl text-[11px] font-bold border border-cream-300 bg-cream-50 text-coffee-800 touch-btn">+ Add extra class</button>`;
  }

  function renderAttendance() {
    document.getElementById('attendanceSummary').innerHTML = attendanceStats().map(s => {
      const low = s.percent < 80;
      const open = s.name === openSubject;
      const gone = '80% is no longer reachable with the classes planned. Talk to your faculty.';
      const advice = s.canMiss < 0 ? gone
        : low ? `Attend the next ${s.needed} attendance${s.needed === 1 ? '' : 's'} to get back to 80%.`
        : s.canMiss > 0 ? `You can miss ${s.canMiss} more attendance${s.canMiss === 1 ? '' : 's'} this semester.` : 'Do not miss any more classes this semester.';
      const colour = low || s.canMiss < 0 ? '#E5484D' : s.canMiss <= 2 ? '#D48A1C' : '#1F9D5B';
      return `<div class="bg-white rounded-2xl p-3.5 border border-cream-200">
        <button type="button" data-subject="${escapeText(s.name)}" aria-expanded="${open}" class="w-full text-left touch-btn">
          <span class="flex items-start justify-between gap-2">
            <span class="text-xs font-extrabold text-coffee-900 break-words min-w-0">${escapeText(s.name)}</span>
            <span class="text-lg font-black shrink-0" style="color:${colour}">${s.percent}%</span>
          </span>
          <span class="block relative h-2 rounded-full bg-cream-200 my-1.5">
            <span class="block h-2 rounded-full" style="width:${s.percent}%;background:${colour}"></span>
            <span class="absolute bg-coffee-900" style="left:80%;top:-2px;width:2px;height:12px"></span>
          </span>
          <span class="block text-[10px] font-bold text-coffee-500">Attended ${s.attended} of ${s.held} · Missed ${s.missed} · About ${s.total} this semester</span>
          <span class="block text-[11px] font-extrabold mt-1" style="color:${colour}">${advice}</span>
          <span class="block text-[10px] font-bold text-coffee-500 mt-1">${open ? 'Hide dates' : 'Tap to see dates'} <i class="fa-solid fa-chevron-${open ? 'up' : 'down'}"></i></span>
        </button>
        ${open ? subjectDetails(s) : ''}
      </div>`;
    }).join('') || '<p class="text-xs text-coffee-400 italic">Add your classes in the Timetable tab first.</p>';
  }

  // The class list in the form depends on the date chosen.
  function fillSessionChoices() {
    const date = document.getElementById('attDate').value;
    const sessions = date ? collegeDay(date).classes : [];
    document.getElementById('attClass').innerHTML = sessions.map(c =>
      `<option value="${c.id}">${escapeText(c.name)}${c.start ? ' · ' + formatTimeDisplay(c.start) : ''}${c.extra ? ' (extra)' : ''}</option>`
    ).join('') || '<option value="">No classes on this date</option>';
    showSessionCount();
  }

  function showSessionCount() {
    const date = document.getElementById('attDate').value;
    const c = date && collegeDay(date).classes.find(x => x.id === document.getElementById('attClass').value);
    document.getElementById('attCount').value = c ? countOf(date, c) : 1;
  }

  function renderAttendanceTab() {
    const field = document.getElementById('attDate');
    field.min = CLASSWORK[0];
    field.max = getDayDateKey(new Date());
    if (!field.value) field.value = field.max;
    fillSessionChoices();
    const names = [...new Set(myClasses().map(c => c.name))];
    document.getElementById('extraSubject').innerHTML = names.map(n => `<option>${escapeText(n)}</option>`).join('');
    const extraDate = document.getElementById('extraDate');
    extraDate.min = CLASSWORK[0];
    extraDate.max = CLASSWORK[1];
    if (!extraDate.value) extraDate.value = field.max;
    renderAttendance();
  }

  function saveAttendance(data) {
    trackerData.attendance = data;
    saveData();
    renderCollegeCard();
    fillSessionChoices();
    renderAttendance();
  }

  function setUpAttendance() {
    const field = id => document.getElementById(id);
    field('attDate').addEventListener('change', fillSessionChoices);
    field('attClass').addEventListener('change', showSessionCount);

    // Suggest an end time 55 minutes after the start; it can be changed.
    field('extraStart').addEventListener('change', () => {
      const [hour, minute] = field('extraStart').value.split(':').map(Number);
      if (Number.isNaN(hour)) return;
      const total = Math.min(hour * 60 + minute + 55, 1439);
      field('extraEnd').value = `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
    });

    field('attForm').addEventListener('submit', e => {
      e.preventDefault();
      const date = field('attDate').value;
      if (date < CLASSWORK[0] || date > getDayDateKey(new Date())) {
        alert('Pick a date between the start of classwork and today.');
        return;
      }
      const c = collegeDay(date).classes.find(x => x.id === field('attClass').value);
      if (!c) return;
      openSubject = c.name;
      const status = field('attStatus').value;
      if (status !== 'cancelled') setCount(date, c, Number(field('attCount').value));
      setMark(date, c, status === 'attended' ? (c.missed ? 'attended' : '') : status);
      renderAttendance();
    });

    field('extraForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = field('extraSubject').value;
      const date = field('extraDate').value;
      const start = field('extraStart').value;
      const end = field('extraEnd').value;
      const count = Number(field('extraCount').value);
      if (!name || !date || !start || !end) return;
      if (end <= start) {
        alert('The end time must be after the start time.');
        return;
      }
      if (date < CLASSWORK[0] || date > CLASSWORK[1]) {
        alert('Pick a date within this semester.');
        return;
      }
      if (collegeDay(date).classes.some(c => c.name === name && c.start === start)) {
        alert('That class is already there for this date and time.');
        return;
      }
      const data = attendance();
      openSubject = name;
      e.target.reset();
      field('extraSubject').value = name;
      field('extraDate').value = getDayDateKey(new Date());
      saveAttendance({ ...data, extras: [...data.extras, { id: 'extra_' + Date.now(), date, name, start, end, count }] });
      alert(`Extra class added for ${niceDate(date)}.`);
    });

    field('attendanceSummary').addEventListener('click', e => {
      const subject = e.target.closest('[data-subject]');
      const undo = e.target.closest('[data-undo]');
      const removeExtra = e.target.closest('[data-remove-extra]');
      const addExtra = e.target.closest('[data-add-extra]');
      const data = attendance();
      if (subject) {
        openSubject = openSubject === subject.dataset.subject ? '' : subject.dataset.subject;
        renderAttendance();
      } else if (addExtra) {
        field('extraSubject').value = addExtra.dataset.addExtra;
        field('extraForm').scrollIntoView({ block: 'center' });
      } else if (undo && confirm('Remove this mark?')) {
        const records = { ...data.records };
        delete records[undo.dataset.undo];
        saveAttendance({ ...data, records });
      } else if (removeExtra && confirm('Delete this extra class?')) {
        const extra = data.extras.find(x => x.id === removeExtra.dataset.removeExtra);
        const records = { ...data.records };
        const counts = { ...data.counts };
        delete records[`${extra.date}|${extra.name}|${extra.start || ''}`];
        delete counts[`${extra.date}|${extra.name}|${extra.start || ''}`];
        saveAttendance({ counts, records, extras: data.extras.filter(x => x !== extra) });
      }
    });

    field('dayClassList').addEventListener('click', e => {
      const cycle = e.target.closest('[data-cycle]');
      if (cycle) {
        const day = cycle.dataset.date;
        const session = collegeDay(day).classes.find(x => x.id === cycle.dataset.cycle);
        setCount(day, session, (countOf(day, session) % 3) + 1);
        renderDayClasses(day);
        return;
      }
      const button = e.target.closest('[data-mark]');
      if (!button) return;
      const { date, mark } = button.dataset;
      const c = collegeDay(date).classes.find(x => x.id === button.dataset.class);
      setMark(date, c, attendance().records[sessionKey(date, c)] === mark ? '' : mark);
      renderDayClasses(date);
    });
  }

  function setUpCollege() {
    setUpAttendance();
    setUpCalendar();
    setUpClasses();
    setUpCollegeTabs();
    setUpMyExams();
    const open = () => { renderCollegeSheet(); showModal('collegeModal', 'collegeCardSheet'); };
    document.getElementById('collegeCard').addEventListener('click', open);
    document.getElementById('closeCollegeModal').addEventListener('click', () => hideModal('collegeModal', 'collegeCardSheet'));
    document.getElementById('collegeModal').addEventListener('click', e => {
      if (e.target.id === 'collegeModal') hideModal('collegeModal', 'collegeCardSheet');
    });
    [['classAlertToggle', 'classAlerts'], ['dateAlertToggle', 'dateAlerts']].forEach(([id, key]) => {
      document.getElementById(id).addEventListener('change', e => {
        trackerData.college = { ...trackerData.college, [key]: e.target.checked };
        saveData();
      });
    });
    setInterval(renderCollegeCard, 60000);
    document.addEventListener('visibilitychange', renderCollegeCard);
  }

  // --- Date & Time Utilities ---
  function getMonday(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function getWeekKey(date) {
    const monday = getMonday(date);
    const y = monday.getFullYear();
    const m = String(monday.getMonth() + 1).padStart(2, '0');
    const d = String(monday.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatShortDate(date) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2, '0')}`;
  }

  function getDateForWeekDay(monday, dayIndex) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + dayIndex);
    return d;
  }

  function getDayDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatTimeDisplay(timeStr) {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${ampm}`;
  }

  function getTodayIndexInCurrentWeek() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const mon = getMonday(currentDate);
    const diffDays = Math.round((today - mon) / (24 * 60 * 60 * 1000));
    if (diffDays >= 0 && diffDays < 7) {
      return diffDays;
    }
    return 0;
  }

  // --- Default Starter Habits & Sample Day Events ---
  function generateDefaultData() {
    const today = new Date();
    const currentWeekKey = getWeekKey(today);
    const thisMonday = getMonday(today);

    const defaultGoals = [
      { id: 'goal_1', name: 'Morning Workout & Stretch', category: 'Health', timeOfDay: 'Morning', color: '#2F7F78', target: 5 },
      { id: 'goal_2', name: 'Drink 2L Water Daily', category: 'Habit', timeOfDay: 'Morning', color: '#B7791F', target: 7 },
      { id: 'goal_3', name: 'Deep Coding / Work Session', category: 'Work', timeOfDay: 'Afternoon', color: '#4B5563', target: 5 },
      { id: 'goal_4', name: 'Read 20 mins of Book', category: 'Study', timeOfDay: 'Evening', color: '#3B6EA8', target: 5 },
      { id: 'goal_5', name: 'Evening Walk / Screen Break', category: 'Personal', timeOfDay: 'Evening', color: '#4F7F52', target: 4 }
    ];

    const logs = {};
    logs[currentWeekKey] = {
      'goal_1': [1, 1, 1, 1, 0, 0, 0],
      'goal_2': [1, 1, 1, 1, 0, 0, 0],
      'goal_3': [1, 1, 1, 0, 0, 0, 0],
      'goal_4': [1, 1, 0, 1, 0, 0, 0],
      'goal_5': [0, 1, 1, 1, 0, 0, 0]
    };

    const notes = {};
    notes[currentWeekKey] = "Build momentum with morning consistency and screen break!";

    const dayEvents = {};
    const wednesdayDate = getDateForWeekDay(thisMonday, 2);
    const fridayDate = getDateForWeekDay(thisMonday, 4);

    dayEvents[getDayDateKey(wednesdayDate)] = [
      { id: 'evt_sample_1', title: 'Doctor Appointment', time: '16:30', alertOneHour: true, notified: false, completed: true },
      { id: 'evt_sample_2', title: 'Submit Weekly Report', time: '18:00', alertOneHour: true, notified: false, completed: false }
    ];

    dayEvents[getDayDateKey(fridayDate)] = [
      { id: 'evt_sample_3', title: 'Dinner with friends', time: '20:00', alertOneHour: true, notified: false, completed: false }
    ];

    return { soundEnabled: true, notificationsEnabled: false, goals: defaultGoals, logs, notes, dayEvents };
  }

  // --- Storage ---
  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        trackerData = JSON.parse(raw);
        if (!trackerData.goals) trackerData.goals = [];
        trackerData.goals.forEach(g => { g.color = OLD_COLOURS[g.color] || g.color; });
        if (!trackerData.logs) trackerData.logs = {};
        if (!trackerData.notes) trackerData.notes = {};
        if (!trackerData.dayEvents) trackerData.dayEvents = {};
        if (trackerData.soundEnabled === undefined) trackerData.soundEnabled = true;
        return;
      }
    } catch (e) {
      console.warn('Could not read storage', e);
    }
    trackerData = generateDefaultData();
    saveData();
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trackerData));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
    if (NATIVE) scheduleNativeSync();
    else if (typeof syncRemindersToWorker === 'function') syncRemindersToWorker();
  }

  function getCurrentWeekLogs() {
    const key = getWeekKey(currentDate);
    if (!trackerData.logs[key]) {
      trackerData.logs[key] = {};
    }
    return trackerData.logs[key];
  }

  function getGoalLogs(goalId) {
    const weekLogs = getCurrentWeekLogs();
    if (!weekLogs[goalId]) {
      weekLogs[goalId] = [0, 0, 0, 0, 0, 0, 0];
    }
    return weekLogs[goalId];
  }

  // --- SPECIFIC DAY EVENTS LOGIC ---
  function getEventsForDate(dateKey) {
    if (!trackerData.dayEvents[dateKey]) {
      trackerData.dayEvents[dateKey] = [];
    }
    return trackerData.dayEvents[dateKey];
  }

  window.addDayEvent = function (title, time, alertOneHour) {
    if (!title || !title.trim()) return;
    const thisMon = getMonday(currentDate);
    const targetDate = getDateForWeekDay(thisMon, activeDayIndex);
    const dateKey = getDayDateKey(targetDate);

    const events = getEventsForDate(dateKey);
    events.push({
      id: 'evt_' + Date.now(),
      title: title.trim(),
      time: time || '12:00',
      alertOneHour: alertOneHour !== false,
      notified: false,
      completed: false
    });

    saveData();
    renderDayViewModalContent();
    renderDayPickerRow();
    checkUpcomingEventReminders();
    return { evt: events[events.length - 1], dateKey };
  };

  window.toggleDayEvent = function (eventId) {
    const thisMon = getMonday(currentDate);
    const targetDate = getDateForWeekDay(thisMon, activeDayIndex);
    const dateKey = getDayDateKey(targetDate);
    const events = getEventsForDate(dateKey);

    const evt = events.find(e => e.id === eventId);
    if (evt) {
      evt.completed = !evt.completed;
      playTickSound(evt.completed);
      if (navigator.vibrate) {
        try { navigator.vibrate(25); } catch (e) {}
      }
      saveData();
      renderDayViewModalContent();
      renderDayPickerRow();
      checkUpcomingEventReminders();
    }
  };

  window.deleteDayEvent = function (eventId) {
    const thisMon = getMonday(currentDate);
    const targetDate = getDateForWeekDay(thisMon, activeDayIndex);
    const dateKey = getDayDateKey(targetDate);
    const events = getEventsForDate(dateKey);

    trackerData.dayEvents[dateKey] = events.filter(e => e.id !== eventId);
    saveData();
    renderDayViewModalContent();
    renderDayPickerRow();
    checkUpcomingEventReminders();
  };

  // --- STREAK CALCULATION ---
  // --- Fixed-day habits (0 = Monday ... 6 = Sunday; no days means any day) ---
  const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const SWATCHES = [['#2F7F78', 'Teal'], ['#3B6EA8', 'Blue'], ['#6B5CA5', 'Violet'], ['#B4536A', 'Rose'], ['#B7791F', 'Amber'], ['#4F7F52', 'Green'], ['#4B5563', 'Slate']];
  let selectedDays = new Set();

  function hasFixedDays(goal) {
    return Array.isArray(goal.days) && goal.days.length > 0;
  }

  function isScheduled(goal, dayIndex) {
    return !hasFixedDays(goal) || goal.days.includes(dayIndex);
  }

  function renderDayChips() {
    const box = document.getElementById('goalDayChips');
    box.innerHTML = DAY_SHORT.map((label, i) => `
      <button type="button" data-day="${i}" aria-pressed="${selectedDays.has(i)}" class="h-9 rounded-lg text-[11px] font-bold border touch-btn ${
        selectedDays.has(i) ? 'bg-coffee-800 border-coffee-800 text-cream-50' : 'bg-white border-cream-300 text-coffee-700'
      }">${label}</button>`).join('');

    const target = document.getElementById('goalTargetInput');
    target.disabled = selectedDays.size > 0;
    if (selectedDays.size > 0) target.value = selectedDays.size;

    // Only the Android app can ring a reminder, so the web version hides the option.
    const row = document.getElementById('goalRemindRow');
    const show = Boolean(NATIVE) && selectedDays.size > 0;
    document.getElementById('goalTimeRow').classList.toggle('hidden', !NATIVE);
    row.classList.toggle('hidden', !show);
    row.classList.toggle('flex', show);
  }

  function renderSwatches() {
    const input = document.getElementById('goalColorInput');
    document.getElementById('colorSwatches').innerHTML = SWATCHES.map(([value, label]) => `
      <button type="button" data-color="${value}" title="${label}" aria-label="${label}" aria-pressed="${input.value === value}"
        class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs touch-btn"
        style="background-color:${value};${input.value === value ? `box-shadow:0 0 0 2px #fff,0 0 0 4px ${value}` : ''}">
        ${input.value === value ? '<i class="fa-solid fa-check"></i>' : ''}
      </button>`).join('');
  }

  function fixedDayStreak(goal) {
    let streak = 0;
    const day = new Date();
    day.setHours(12, 0, 0, 0);
    for (let back = 0; back < 370; back++, day.setDate(day.getDate() - 1)) {
      const index = (day.getDay() + 6) % 7;
      if (!goal.days.includes(index)) continue;
      const done = ((trackerData.logs[getWeekKey(day)] || {})[goal.id] || [])[index] === 1;
      if (done) streak++;
      else if (back > 0) break;
    }
    return streak;
  }

  function calculateHabitStreak(goalId) {
    const goal = trackerData.goals.find(g => g.id === goalId);
    if (goal && hasFixedDays(goal)) return fixedDayStreak(goal);
    const today = new Date();
    let currentDay = today.getDay();
    let dayIdx = currentDay === 0 ? 6 : currentDay - 1;

    const weekLogs = trackerData.logs[getWeekKey(today)] || {};
    const logs = weekLogs[goalId] || [0, 0, 0, 0, 0, 0, 0];

    let streak = 0;
    let startIdx = dayIdx;
    if (logs[startIdx] !== 1 && startIdx > 0 && logs[startIdx - 1] === 1) {
      startIdx = startIdx - 1;
    }

    for (let i = startIdx; i >= 0; i--) {
      if (logs[i] === 1) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  }

  function calculateOverallStreak() {
    const today = new Date();
    let currentDay = today.getDay();
    let dayIdx = currentDay === 0 ? 6 : currentDay - 1;
    const weekLogs = trackerData.logs[getWeekKey(today)] || {};

    let streak = 0;
    for (let d = dayIdx; d >= 0; d--) {
      let anyDone = false;
      for (const g of trackerData.goals) {
        if ((weekLogs[g.id] || [])[d] === 1) {
          anyDone = true;
          break;
        }
      }
      if (anyDone) {
        streak++;
      } else if (d === dayIdx) {
        continue;
      } else {
        break;
      }
    }
    return streak;
  }

  // --- 1-TAP TOGGLE TICK MARK (✓) ---
  window.toggleTick = function (goalId, dayIndex) {
    const logs = getGoalLogs(goalId);
    const wasTicked = logs[dayIndex] === 1;
    logs[dayIndex] = wasTicked ? 0 : 1;

    playTickSound(!wasTicked);
    if (navigator.vibrate) {
      try { navigator.vibrate(25); } catch (e) {}
    }

    saveData();
    renderAll();

    const dayModal = document.getElementById('dayViewModal');
    if (!dayModal.classList.contains('hidden')) {
      renderDayViewModalContent();
    }

    checkAllGoalsComplete();
  };

  function checkAllGoalsComplete() {
    if (trackerData.goals.length === 0) return;
    const weekLogs = getCurrentWeekLogs();
    let allMet = true;
    for (const g of trackerData.goals) {
      const arr = weekLogs[g.id] || [];
      const count = arr.filter(x => x === 1).length;
      if (count < g.target) {
        allMet = false;
        break;
      }
    }
    if (allMet) {
      triggerCelebration();
    }
  }

  // --- DAILY QUOTE ---
  function updateQuote(idx = null) {
    if (idx !== null) {
      currentQuoteIndex = idx % QUOTES.length;
    } else {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const diff = now - start;
      const oneDay = 1000 * 60 * 60 * 24;
      const dayOfYear = Math.floor(diff / oneDay);
      currentQuoteIndex = dayOfYear % QUOTES.length;
    }
    const q = QUOTES[currentQuoteIndex];
    document.getElementById('dailyQuoteText').textContent = `"${q.text}"`;
    document.getElementById('dailyQuoteAuthor').textContent = `— ${q.author}`;
  }

  // --- DAY VIEW MODAL RENDERING ---
  window.openDayView = function (dayIndex) {
    activeDayIndex = Math.max(0, Math.min(6, dayIndex));
    renderDayViewModalContent();
    showModal('dayViewModal', 'dayViewCard');
  };

  function renderDayViewModalContent() {
    const thisMon = getMonday(currentDate);
    const targetDate = getDateForWeekDay(thisMon, activeDayIndex);
    const dateKey = getDayDateKey(targetDate);

    const noteBox = document.getElementById('dayNoteInput');
    noteBox.dataset.date = dateKey;
    noteBox.value = (trackerData.dayNotes || {})[dateKey] || '';
    renderDayClasses(dateKey);

    const dayFullNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const today = new Date();
    today.setHours(0,0,0,0);
    const isToday = targetDate.getTime() === today.getTime();

    document.getElementById('dayModalSubtitle').textContent = isToday ? "Today's Agenda" : `${dayFullNames[activeDayIndex]} Agenda`;
    document.getElementById('dayModalTitle').textContent = `${dayFullNames[activeDayIndex]}, ${monthNames[targetDate.getMonth()]} ${String(targetDate.getDate()).padStart(2, '0')}`;

    // Festival Banner Check
    const festBanner = document.getElementById('dayFestivalBanner');
    const fest = getIndianFestival(targetDate);
    if (fest) {
      document.getElementById('festivalEmoji').textContent = fest.emoji;
      document.getElementById('festivalFullName').textContent = fest.fullName;
      festBanner.classList.remove('hidden');
    } else {
      festBanner.classList.add('hidden');
    }

    // 1. One-time specific events list
    const events = getEventsForDate(dateKey);
    const eventsList = document.getElementById('dayEventsList');
    const noEventsMsg = document.getElementById('noEventsMsg');
    const eventsCountBadge = document.getElementById('dayEventsCount');

    eventsCountBadge.textContent = `${events.length} event${events.length === 1 ? '' : 's'}`;

    if (events.length === 0) {
      eventsList.innerHTML = '';
      noEventsMsg.classList.remove('hidden');
    } else {
      noEventsMsg.classList.add('hidden');
      eventsList.innerHTML = events.map(evt => `
        <div class="p-2.5 rounded-xl border transition-all ${
          evt.completed 
            ? 'bg-cream-100 border-cream-300 opacity-80' 
            : 'bg-white border-cream-300 shadow-2xs'
        }">
          <div class="flex items-center justify-between">
            <button onclick="window.toggleDayEvent('${evt.id}')" class="flex items-center gap-2.5 text-left flex-1 touch-btn min-w-0">
              <div class="w-6 h-6 rounded-lg flex items-center justify-center border transition-all shrink-0 ${
                evt.completed 
                  ? 'bg-coffee-800 border-coffee-800 text-cream-50' 
                  : 'border-cream-400 bg-cream-50'
              }">
                ${evt.completed ? '<i class="fa-solid fa-check text-xs"></i>' : ''}
              </div>
              <div class="min-w-0 flex-1">
                <span class="text-xs font-bold text-coffee-900 block truncate ${evt.completed ? 'line-through text-coffee-500' : ''}">
                  ${evt.title}
                </span>
                <div class="flex items-center gap-2 mt-0.5">
                  <span class="text-[10px] font-extrabold text-caramel-600">
                    ${formatTimeDisplay(evt.time)}
                  </span>
                </div>
              </div>
            </button>

            <button onclick="window.openEventCalendar('${evt.id}', '${dateKey}')" class="p-1.5 text-coffee-500 hover:text-coffee-900 touch-btn ml-2 shrink-0" title="Add to phone calendar">
              <i class="fa-solid fa-calendar-plus text-xs"></i>
            </button>

            <button onclick="window.deleteDayEvent('${evt.id}')" class="p-1.5 text-coffee-400 hover:text-rose-700 touch-btn ml-2 shrink-0" title="Delete">
              <i class="fa-solid fa-xmark text-xs"></i>
            </button>
          </div>
        </div>
      `).join('');
    }

    // 2. Habits for this day list
    const habitsList = document.getElementById('dayHabitsList');
    const weekLogs = getCurrentWeekLogs();
    const goals = trackerData.goals.filter(g => isScheduled(g, activeDayIndex) || (weekLogs[g.id] || [])[activeDayIndex] === 1);

    let completedHabitsCount = 0;
    if (goals.length === 0) {
      habitsList.innerHTML = '<p class="text-xs text-coffee-400 italic text-center py-2">No habits for this day.</p>';
    } else {
      habitsList.innerHTML = goals.map(g => {
        const logs = weekLogs[g.id] || [0,0,0,0,0,0,0];
        const isDone = logs[activeDayIndex] === 1;
        if (isDone) completedHabitsCount++;
        const icon = CATEGORY_ICONS[g.category] || 'fa-check';
        const color = g.color || BROWN_PALETTE.espresso;

        return `
          <div class="flex items-center justify-between p-2.5 rounded-2xl border transition-all ${
            isDone 
              ? 'bg-cream-100 border-cream-300' 
              : 'bg-white border-cream-300 shadow-2xs'
          }">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-7 h-7 rounded-xl flex items-center justify-center text-cream-50 text-xs shrink-0" style="background-color: ${color}">
                <i class="fa-solid ${icon}"></i>
              </div>
              <div class="min-w-0">
                <span class="text-xs font-extrabold text-coffee-900 block truncate ${isDone ? 'line-through text-coffee-500' : ''}">
                  ${g.name}
                </span>
                <span class="text-[10px] text-coffee-500 font-semibold">${g.category}</span>
              </div>
            </div>

            <button 
              onclick="window.toggleTick('${g.id}', ${activeDayIndex})" 
              class="w-9 h-9 rounded-xl flex items-center justify-center transition-all transform active:scale-90 border touch-btn ${
                isDone 
                  ? 'text-cream-50 font-bold shadow-xs' 
                  : 'bg-cream-50 border-cream-300 text-cream-400 hover:border-coffee-500'
              }"
              style="${isDone ? `background-color: ${color}; border-color: ${color};` : ''}"
            >
              ${isDone ? '<i class="fa-solid fa-check text-xs check-animation"></i>' : '<span class="text-xs font-bold text-coffee-400">+</span>'}
            </button>
          </div>
        `;
      }).join('');
    }

    // 3. Habit Progress Score for this Day (Excludes specific events/tasks as requested)
    const totalHabits = goals.length;
    const pct = totalHabits > 0 ? Math.round((completedHabitsCount / totalHabits) * 100) : 0;

    document.getElementById('dayModalScore').textContent = `${pct}%`;
    document.getElementById('dayModalSub').textContent = `(${completedHabitsCount} of ${totalHabits} habits completed)`;
    document.getElementById('dayModalProgressBar').style.width = `${pct}%`;
  }

  // --- 7-DAY PICKER ROW RENDERING ---
  function renderDayPickerRow() {
    const row = document.getElementById('dayPickerRow');
    if (!row) return;

    const thisMon = getMonday(currentDate);
    const dayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const goals = trackerData.goals;
    const weekLogs = getCurrentWeekLogs();

    const today = new Date();
    today.setHours(0,0,0,0);

    let html = '';
    for (let i = 0; i < 7; i++) {
      const d = getDateForWeekDay(thisMon, i);
      const dateKey = getDayDateKey(d);
      const isToday = d.getTime() === today.getTime();

      let dayTicks = 0;
      goals.forEach(g => {
        if ((weekLogs[g.id] || [])[i] === 1) dayTicks++;
      });

      const events = trackerData.dayEvents[dateKey] || [];
      const hasEvents = events.length > 0;
      const allEventsDone = hasEvents && events.every(e => e.completed);
      const fest = getIndianFestival(d);

      html += `
        <button 
          onclick="window.openDayView(${i})"
          class="flex flex-col items-center justify-center py-2 px-0.5 rounded-xl transition-all border transform active:scale-95 touch-btn ${
            isToday 
              ? 'bg-coffee-800 text-cream-50 border-coffee-800 shadow-2xs font-black' 
              : 'bg-cream-50/80 border-cream-200/80 text-coffee-800 hover:bg-cream-100'
          }"
        >
          <span class="text-[9px] font-bold uppercase tracking-wider leading-none mb-0.5 ${isToday ? 'text-amber-200' : 'text-coffee-400'}">${dayLetters[i]}</span>
          <span class="text-xs font-black leading-none ${isToday ? 'text-cream-50' : 'text-coffee-900'}">${d.getDate()}</span>
          
          ${fest ? `
            <span class="text-[7.5px] font-bold text-amber-900 bg-amber-100/90 rounded px-1 py-0.2 mt-0.5 max-w-[95%] truncate leading-tight block text-center" title="${fest.fullName}">
              ${fest.emoji} ${fest.name}
            </span>
          ` : ''}

          <div class="flex items-center gap-0.5 mt-1">
            ${dayTicks > 0 
              ? `<span class="text-[9px] font-black ${isToday ? 'text-amber-300' : 'text-coffee-700'}">${dayTicks}✓</span>` 
              : `<span class="text-[8px] text-cream-300 leading-none">•</span>`
            }
            ${hasEvents 
              ? `<i class="fa-solid fa-bell text-[7.5px] ${allEventsDone ? 'text-emerald-500' : 'text-amber-500'}" title="${events.length} event(s)"></i>` 
              : ''
            }
          </div>
        </button>
      `;
    }

    row.innerHTML = html;
  }

  // --- RENDERING ---

  function renderWeekHeader() {
    const monday = getMonday(currentDate);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    const year = sunday.getFullYear();
    const rangeStr = `${formatShortDate(monday)} - ${formatShortDate(sunday)}`;
    document.getElementById('currentWeekRange').textContent = rangeStr;
    const yearBadge = document.getElementById('currentYearBadge');
    if (yearBadge) yearBadge.textContent = String(year);
    const headerYear = document.getElementById('headerYearText');
    if (headerYear) headerYear.textContent = String(year);

    const todayMon = getMonday(new Date());
    const isThisWeek = monday.getTime() === todayMon.getTime();
    const subLabel = document.getElementById('currentWeekSubtitle');
    if (isThisWeek) {
      subLabel.textContent = 'This Week (Current)';
      subLabel.className = 'text-[10px] text-caramel-600 font-extrabold uppercase tracking-wider';
    } else {
      const diffWeeks = Math.round((monday - todayMon) / (7 * 24 * 60 * 60 * 1000));
      subLabel.textContent = diffWeeks < 0 ? `${Math.abs(diffWeeks)} wk(s) ago` : `In ${diffWeeks} wk(s)`;
      subLabel.className = 'text-[10px] text-coffee-500 font-bold uppercase tracking-wider';
    }

    const weekKey = getWeekKey(currentDate);
    document.getElementById('weeklyNoteInput').value = trackerData.notes[weekKey] || '';
  }

  function renderKPIs() {
    const goals = trackerData.goals;
    const weekLogs = getCurrentWeekLogs();

    let totalTarget = 0;
    let totalTicked = 0;
    const dayTickCounts = [0, 0, 0, 0, 0, 0, 0];

    goals.forEach(goal => {
      totalTarget += Number(goal.target) || 0;
      const logs = weekLogs[goal.id] || [0, 0, 0, 0, 0, 0, 0];
      logs.forEach((val, dIdx) => {
        if (val === 1) {
          totalTicked++;
          dayTickCounts[dIdx]++;
        }
      });
    });

    const percentage = totalTarget > 0 ? Math.min(100, Math.round((totalTicked / totalTarget) * 100)) : 0;
    document.getElementById('statCompletion').textContent = `${percentage}%`;
    document.getElementById('statProgressSub').textContent = `${totalTicked} of ${totalTarget} tasks ticked ✓`;

    const progBar = document.getElementById('statProgressBar');
    progBar.style.width = `${percentage}%`;

    const dayShorts = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const dayDotsContainer = document.getElementById('activeDaysIndicators');
    dayDotsContainer.innerHTML = '';
    
    const currentDay = new Date().getDay();
    const todayIndex = currentDay === 0 ? 6 : currentDay - 1;
    const isThisActualWeek = getMonday(currentDate).getTime() === getMonday(new Date()).getTime();

    for (let i = 0; i < 7; i++) {
      const active = dayTickCounts[i] > 0;
      const isToday = (i === todayIndex) && isThisActualWeek;

      const dot = document.createElement('div');
      dot.className = `w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-bold transition-all ${
        active 
          ? 'bg-coffee-800 text-cream-50 font-black' 
          : 'bg-cream-100 text-coffee-400 font-medium'
      } ${isToday ? 'ring-1.5 ring-caramel-500 font-black' : ''}`;
      dot.textContent = dayShorts[i];
      dayDotsContainer.appendChild(dot);
    }

    let maxIdx = 0;
    let maxVal = 0;
    const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    dayTickCounts.forEach((cnt, idx) => {
      if (cnt > maxVal) {
        maxVal = cnt;
        maxIdx = idx;
      }
    });
    const bestDayEl = document.getElementById('statBestDay');
    bestDayEl.textContent = maxVal > 0 ? `Best: ${dayNames[maxIdx]} (${maxVal} ✓)` : 'Mon - Sun';

    const streak = calculateOverallStreak();
    document.getElementById('statOverallStreak').innerHTML = `<i class="fa-solid fa-fire text-amber-600"></i> ${streak}d`;
  }

  // --- Habit order ---
  let reorderMode = false;

  function visibleGoals() {
    return trackerData.goals.filter(g => activeFilter === 'all' || (g.timeOfDay || 'Anytime') === activeFilter);
  }

  window.moveGoal = function (goalId, step) {
    const shown = visibleGoals();
    const from = shown.findIndex(g => g.id === goalId);
    const other = shown[from + step];
    if (from < 0 || !other) return;
    const list = trackerData.goals;
    const a = list.indexOf(shown[from]);
    const b = list.indexOf(other);
    [list[a], list[b]] = [list[b], list[a]];
    saveData();
    renderAll();
  };

  document.getElementById('reorderBtn').addEventListener('click', () => {
    reorderMode = !reorderMode;
    document.getElementById('reorderLabel').textContent = reorderMode ? 'Done' : 'Reorder';
    renderGoalsCards();
  });

  function renderGoalsCards() {
    const container = document.getElementById('goalsCardsList');
    const emptyState = document.getElementById('noGoalsState');
    let goals = trackerData.goals;
    const weekLogs = getCurrentWeekLogs();

    if (activeFilter !== 'all') {
      goals = goals.filter(g => (g.timeOfDay || 'Anytime') === activeFilter);
    }

    if (!goals || goals.length === 0) {
      container.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }
    emptyState.classList.add('hidden');

    const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const dayFull = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    const currentDay = new Date().getDay();
    const todayIndex = currentDay === 0 ? 6 : currentDay - 1;
    const isThisActualWeek = getMonday(currentDate).getTime() === getMonday(new Date()).getTime();

    let html = '';

    goals.forEach(goal => {
      const logs = weekLogs[goal.id] || [0, 0, 0, 0, 0, 0, 0];
      const countTicked = logs.filter(v => v === 1).length;
      const isMet = countTicked >= goal.target;
      const icon = CATEGORY_ICONS[goal.category] || 'fa-check';
      const themeColor = goal.color || BROWN_PALETTE.espresso;
      const habitStreak = calculateHabitStreak(goal.id);

      html += `
        <div class="bg-white border border-cream-200/90 rounded-2xl p-3 shadow-2xs hover:shadow-xs transition-all">
          
          <div class="flex items-center justify-between mb-2.5">
            <div class="flex items-center gap-2 min-w-0">
              <div class="w-7 h-7 rounded-lg flex items-center justify-center text-cream-50 shrink-0 text-xs" style="background-color: ${themeColor}">
                <i class="fa-solid ${icon}"></i>
              </div>
              <div class="min-w-0">
                <div class="font-extrabold text-coffee-900 text-xs truncate flex items-center gap-1.5 leading-snug">
                  <span>${goal.name}</span>
                  ${isMet ? '<i class="fa-solid fa-circle-check text-emerald-700 text-xs" title="Goal Met!"></i>' : ''}
                </div>
                <div class="text-[9px] text-coffee-500 font-bold flex items-center gap-1.5 flex-wrap">
                  <span class="px-1.5 py-0.2 rounded bg-cream-100 text-coffee-700">${goal.category}</span>
                  ${goal.remindAt ? `<span class="px-1.5 py-0.2 rounded bg-cream-100 text-coffee-700"><i class="fa-solid fa-bell text-[8px]"></i> ${formatTimeDisplay(goal.remindAt)}</span>` : ''}
                  ${hasFixedDays(goal) ? `<span class="px-1.5 py-0.2 rounded bg-cream-100 text-coffee-700">${goal.days.map(i => DAY_SHORT[i]).join(', ')}</span>` : ''}
                  ${goal.timeOfDay && goal.timeOfDay !== 'Anytime' ? `<span class="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">${goal.timeOfDay}</span>` : ''}
                  ${habitStreak > 0 ? `<span class="text-caramel-600 font-extrabold flex items-center gap-0.5"><i class="fa-solid fa-fire text-amber-600 text-[8px]"></i> ${habitStreak}d</span>` : ''}
                </div>
              </div>
            </div>

            <div class="flex items-center gap-1 shrink-0">
              <span class="text-[10px] font-black px-2 py-0.5 rounded-full ${isMet ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-cream-100 text-coffee-800'}">
                ${countTicked}/${goal.target} ✓
              </span>
              ${reorderMode ? `
              <button onclick="window.moveGoal('${goal.id}', -1)" class="w-8 h-8 rounded-lg bg-cream-100 text-coffee-800 touch-btn" aria-label="Move up"><i class="fa-solid fa-arrow-up text-xs"></i></button>
              <button onclick="window.moveGoal('${goal.id}', 1)" class="w-8 h-8 rounded-lg bg-cream-100 text-coffee-800 touch-btn" aria-label="Move down"><i class="fa-solid fa-arrow-down text-xs"></i></button>
              ` : `
              <button onclick="window.openEditGoal('${goal.id}')" class="p-1 text-coffee-400 hover:text-coffee-800 touch-btn" title="Edit">
                <i class="fa-solid fa-pen-to-square text-xs"></i>
              </button>
              <button onclick="window.deleteGoal('${goal.id}')" class="p-1 text-coffee-400 hover:text-rose-700 touch-btn" title="Delete">
                <i class="fa-solid fa-trash-can text-xs"></i>
              </button>
              `}
            </div>
          </div>

          <div class="grid grid-cols-7 gap-1 pt-0.5">
            ${logs.map((isTicked, idx) => {
              const ticked = isTicked === 1;
              const isToday = isThisActualWeek && (idx === todayIndex);
              const off = !ticked && !isScheduled(goal, idx);

              return `
                <button 
                  onclick="window.toggleTick('${goal.id}', ${idx})"
                  title="${dayFull[idx]}: ${off ? 'Not planned' : 'Click to toggle'}"
                  ${off ? 'disabled' : ''}
                  class="h-10 rounded-xl flex flex-col items-center justify-center transition-all transform active:scale-90 touch-btn border ${
                    ticked 
                      ? 'shadow-2xs text-cream-50 font-black' 
                      : 'bg-cream-50 border-cream-200/80 text-coffee-600 hover:bg-cream-100'
                  } ${isToday && !ticked ? 'ring-1.5 ring-caramel-500/80 border-caramel-400' : ''}"
                  style="${ticked ? `background-color: ${themeColor}; border-color: ${themeColor};` : off ? 'opacity:0.3;' : ''}"
                >
                  <span class="text-[9px] font-bold opacity-75 leading-none mb-0.5">${dayLabels[idx]}</span>
                  ${ticked 
                    ? '<i class="fa-solid fa-check text-xs check-animation"></i>' 
                    : '<span class="text-[10px] text-cream-300 leading-none font-bold">•</span>'
                  }
                </button>
              `;
            }).join('')}
          </div>

        </div>
      `;
    });

    container.innerHTML = html;
  }

  function themeColour(name) {
    return `rgb(${getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(' ').join(',')})`;
  }

  window.addEventListener('lookchange', () => { if (trackerData) renderAll(); });

  function renderDailyBarChart() {
    const canvas = document.getElementById('dailyBarChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const goals = trackerData.goals;
    const weekLogs = getCurrentWeekLogs();

    const dayCounts = [0, 0, 0, 0, 0, 0, 0];
    goals.forEach(g => {
      const logs = weekLogs[g.id] || [];
      logs.forEach((val, idx) => {
        if (val === 1) dayCounts[idx]++;
      });
    });

    if (dailyChartInstance) {
      dailyChartInstance.destroy();
    }

    dailyChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: dayLabels,
        datasets: [{
          label: 'Tasks Ticked ✓',
          data: dayCounts,
          backgroundColor: dayCounts.map(cnt => cnt > 0 ? themeColour('--coffee-800') : themeColour('--cream-200')),
          borderRadius: 8,
          borderSkipped: false,
          maxBarThickness: 32
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (evt, elements) => {
          if (elements.length > 0) {
            const index = elements[0].index;
            window.openDayView(index);
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#14201a',
            titleFont: { family: getComputedStyle(document.body).fontFamily, weight: '700', size: 12 },
            bodyFont: { family: getComputedStyle(document.body).fontFamily, size: 12 },
            padding: 10,
            cornerRadius: 10,
            callbacks: {
              label: (ctx) => ` ${ctx.raw} task(s) ticked (Tap to open day)`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              font: { family: getComputedStyle(document.body).fontFamily, size: 11, weight: '700' },
              color: themeColour('--coffee-700')
            }
          },
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1,
              font: { family: getComputedStyle(document.body).fontFamily, size: 10, weight: '600' },
              color: themeColour('--coffee-500')
            },
            grid: { color: themeColour('--cream-200') }
          }
        }
      }
    });
  }

  // --- MINI CALENDAR (JUMP TO ANY WEEK) ---
  function toggleMiniCalendar(forceOpen = null) {
    const card = document.getElementById('miniCalendarCard');
    const chevron = document.getElementById('miniCalChevron');
    if (!card) return;
    const isCurrentlyHidden = card.classList.contains('hidden');
    const shouldOpen = (forceOpen !== null) ? forceOpen : isCurrentlyHidden;

    if (shouldOpen) {
      card.classList.remove('hidden');
      if (chevron) chevron.style.transform = 'rotate(180deg)';
      miniCalViewDate = new Date(currentDate);
      renderMiniCalendar();
    } else {
      card.classList.add('hidden');
      if (chevron) chevron.style.transform = 'rotate(0deg)';
    }
  }

  window.jumpToWeekFromDate = function (year, month, day) {
    currentDate = new Date(year, month, day);
    renderAll();
    toggleMiniCalendar(false);
    playTickSound(true);
  };

  function renderMiniCalendar() {
    const titleEl = document.getElementById('miniCalMonthYearTitle');
    const gridEl = document.getElementById('miniCalDaysGrid');
    if (!titleEl || !gridEl) return;

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const calYear = miniCalViewDate.getFullYear();
    const calMonth = miniCalViewDate.getMonth();
    titleEl.textContent = `${monthNames[calMonth]} ${calYear}`;

    const currentMon = getMonday(currentDate);
    const currentSun = new Date(currentMon);
    currentSun.setDate(currentMon.getDate() + 6);
    currentSun.setHours(23, 59, 59, 999);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDayIndex = new Date(calYear, calMonth, 1).getDay();
    const startDayOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const prevMonthTotalDays = new Date(calYear, calMonth, 0).getDate();

    let html = '';

    // Prev month padding
    for (let p = startDayOffset - 1; p >= 0; p--) {
      const dNum = prevMonthTotalDays - p;
      const prevDate = new Date(calYear, calMonth - 1, dNum);
      const inCurrentWeek = prevDate >= currentMon && prevDate <= currentSun;

      html += `
        <button 
          onclick="window.jumpToWeekFromDate(${calYear}, ${calMonth - 1}, ${dNum})"
          class="h-8 rounded-xl flex flex-col items-center justify-center text-[11px] font-medium text-cream-400 hover:bg-cream-100 touch-btn ${
            inCurrentWeek ? 'bg-cream-200 text-coffee-600 font-bold' : ''
          }"
        >
          <span>${dNum}</span>
        </button>
      `;
    }

    // Current month days
    for (let day = 1; day <= totalDays; day++) {
      const dayDate = new Date(calYear, calMonth, day);
      const isToday = dayDate.getTime() === today.getTime();
      const inCurrentWeek = dayDate >= currentMon && dayDate <= currentSun;
      const fest = getIndianFestival(dayDate);

      html += `
        <button 
          onclick="window.jumpToWeekFromDate(${calYear}, ${calMonth}, ${day})"
          title="${fest ? fest.fullName + ' - Tap to view this week' : 'Tap to jump to this week'}"
          class="h-8 rounded-xl flex flex-col items-center justify-center transition-all transform active:scale-90 touch-btn relative ${
            inCurrentWeek 
              ? 'bg-coffee-800 text-cream-50 font-black shadow-2xs' 
              : 'hover:bg-cream-200 text-coffee-800 font-bold'
          } ${isToday && !inCurrentWeek ? 'border-2 border-caramel-500 font-extrabold' : ''}"
        >
          <span class="text-[11px] leading-none">${day}</span>
          ${fest ? `<span class="w-1.5 h-1.5 rounded-full ${inCurrentWeek ? 'bg-amber-300' : 'bg-amber-600'} mt-0.5"></span>` : ''}
        </button>
      `;
    }

    // Next month padding
    const totalCells = startDayOffset + totalDays;
    const remainingCells = (7 - (totalCells % 7)) % 7;
    for (let n = 1; n <= remainingCells; n++) {
      const nextDate = new Date(calYear, calMonth + 1, n);
      const inCurrentWeek = nextDate >= currentMon && nextDate <= currentSun;

      html += `
        <button 
          onclick="window.jumpToWeekFromDate(${calYear}, ${calMonth + 1}, ${n})"
          class="h-8 rounded-xl flex flex-col items-center justify-center text-[11px] font-medium text-cream-400 hover:bg-cream-100 touch-btn ${
            inCurrentWeek ? 'bg-cream-200 text-coffee-600 font-bold' : ''
          }"
        >
          <span>${n}</span>
        </button>
      `;
    }

    gridEl.innerHTML = html;
  }

  function renderAll() {
    renderWeekHeader();
    renderDayPickerRow();
    renderKPIs();
    renderGoalsCards();
    renderDailyBarChart();
    renderMiniCalendar();
    renderCollegeCard();
    updateSoundUI();
    updateNotificationUI();
    checkUpcomingEventReminders();
  }

  function updateSoundUI() {
    const icon = document.getElementById('soundIcon');
    const modalBtn = document.getElementById('modalSoundToggleBtn');
    if (trackerData.soundEnabled) {
      icon.className = 'fa-solid fa-volume-high text-xs text-coffee-800';
      if (modalBtn) modalBtn.textContent = 'Enabled';
    } else {
      icon.className = 'fa-solid fa-volume-xmark text-xs text-coffee-400';
      if (modalBtn) modalBtn.textContent = 'Muted';
    }
  }

  // --- CELEBRATION ---
  function triggerCelebration() {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 85,
        spread: 60,
        colors: ['#234034', '#8C5338', '#AEC7B7', '#4A6B53', '#A64B2A'],
        origin: { y: 0.6 }
      });
    }
  }

  // --- MODAL CONTROLS ---
  function showModal(modalId, cardId) {
    const modal = document.getElementById(modalId);
    const card = document.getElementById(cardId);
    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
      modal.classList.remove('opacity-0');
      card.classList.remove('translate-y-6', 'translate-y-8');
      card.classList.add('translate-y-0');
    });
  }

  function hideModal(modalId, cardId) {
    const modal = document.getElementById(modalId);
    const card = document.getElementById(cardId);
    modal.classList.add('opacity-0');
    card.classList.remove('translate-y-0');
    card.classList.add('translate-y-6');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 200);
  }

  function openGoalModal(isEdit = false, goalObj = null) {
    const title = document.getElementById('goalModalTitle');
    const idInput = document.getElementById('goalIdInput');
    const nameInput = document.getElementById('goalNameInput');
    const targetInput = document.getElementById('goalTargetInput');
    const catInput = document.getElementById('goalCategoryInput');
    const timeInput = document.getElementById('goalTimeInput');
    const colorInput = document.getElementById('goalColorInput');

    if (isEdit && goalObj) {
      title.textContent = 'Edit Habit';
      idInput.value = goalObj.id;
      nameInput.value = goalObj.name;
      targetInput.value = goalObj.target || 5;
      catInput.value = goalObj.category || 'Habit';
      timeInput.value = goalObj.timeOfDay || 'Anytime';
      colorInput.value = goalObj.color || BROWN_PALETTE.espresso;
      selectedDays = new Set(goalObj.days || []);
      document.getElementById('goalRemindInput').checked = goalObj.remindBefore !== false;
      document.getElementById('goalRemindTimeInput').value = goalObj.remindAt || '';
      document.getElementById('goalBeforeTimeInput').value = goalObj.beforeAt || '18:00';
    } else {
      title.textContent = 'Add New Habit';
      idInput.value = '';
      nameInput.value = '';
      targetInput.value = 5;
      catInput.value = 'Habit';
      timeInput.value = 'Anytime';
      colorInput.value = SWATCHES[0][0];
      selectedDays = new Set();
      document.getElementById('goalRemindInput').checked = true;
      document.getElementById('goalRemindTimeInput').value = '';
      document.getElementById('goalBeforeTimeInput').value = '18:00';
    }
    renderDayChips();
    renderSwatches();
    showModal('goalModal', 'goalModalCard');
  }

  window.openEditGoal = function (goalId) {
    const goal = trackerData.goals.find(g => g.id === goalId);
    if (goal) openGoalModal(true, goal);
  };

  window.deleteGoal = function (goalId) {
    const goal = trackerData.goals.find(g => g.id === goalId);
    if (!goal) return;
    if (confirm(`Delete "${goal.name}"?`)) {
      trackerData.goals = trackerData.goals.filter(g => g.id !== goalId);
      saveData();
      renderAll();
    }
  };

  // --- EVENT LISTENERS ---
  function initEventListeners() {
    // Week navigation
    document.getElementById('prevWeekBtn').addEventListener('click', () => {
      currentDate.setDate(currentDate.getDate() - 7);
      renderAll();
    });

    document.getElementById('nextWeekBtn').addEventListener('click', () => {
      currentDate.setDate(currentDate.getDate() + 7);
      renderAll();
    });

    document.getElementById('todayBtn').addEventListener('click', () => {
      currentDate = new Date();
      renderAll();
    });

    // Mini Calendar Toggle & Month Navigation
    const toggleMiniCalBtn = document.getElementById('toggleMiniCalBtn');
    if (toggleMiniCalBtn) toggleMiniCalBtn.addEventListener('click', () => toggleMiniCalendar());

    const prevMonthBtn = document.getElementById('miniCalPrevMonth');
    if (prevMonthBtn) prevMonthBtn.addEventListener('click', () => {
      miniCalViewDate.setMonth(miniCalViewDate.getMonth() - 1);
      renderMiniCalendar();
    });

    const nextMonthBtn = document.getElementById('miniCalNextMonth');
    if (nextMonthBtn) nextMonthBtn.addEventListener('click', () => {
      miniCalViewDate.setMonth(miniCalViewDate.getMonth() + 1);
      renderMiniCalendar();
    });

    const jumpTodayBtn = document.getElementById('miniCalJumpToday');
    if (jumpTodayBtn) jumpTodayBtn.addEventListener('click', () => {
      miniCalViewDate = new Date();
      currentDate = new Date();
      renderAll();
      toggleMiniCalendar(false);
      playTickSound(true);
    });

    // Toggle Collapsible Daily Activity Bar Chart
    const toggleChartBtn = document.getElementById('toggleChartBtn');
    if (toggleChartBtn) {
      toggleChartBtn.addEventListener('click', () => {
        const chartBox = document.getElementById('chartContainer');
        if (chartBox) {
          const isHidden = chartBox.classList.toggle('hidden');
          if (!isHidden) {
            renderDailyBarChart();
          }
        }
      });
    }

    // Notification Permission triggers
    document.getElementById('notifyPermissionBtn').addEventListener('click', () => requestNotificationPermission(false));
    const modalNotifyBtn = document.getElementById('modalNotifyBtn');
    if (modalNotifyBtn) modalNotifyBtn.addEventListener('click', () => requestNotificationPermission(false));

    const modalTestBtn = document.getElementById('modalTestNotifyBtn');
    if (modalTestBtn) {
      modalTestBtn.addEventListener('click', () => {
        if (NATIVE) { testNativeAlert(); return; }
        if (!('Notification' in window)) {
          alert('Notifications are not supported in this browser.');
          return;
        }
        if (Notification.permission === 'granted') {
          sendSystemNotification(
            '🔔 Test Alert: Progress App',
            '1-Hour reminders are enabled and working properly on your phone!'
          ).then(sent => {
            alert(sent ? '✅ Test notification sent! Check your phone status bar or notification shade.' : '⚠️ Notification blocked by device settings.');
          });
        } else {
          requestNotificationPermission(true);
        }
      });
    }

    // Dismiss in-app upcoming reminder banner (permanently dismisses this specific event from popping up again)
    window.dismissUpcomingReminderBanner = function (e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      if (currentActiveBannerEventId) {
        dismissedReminderIds.add(currentActiveBannerEventId);
      }
      try {
        const today = new Date();
        const events = trackerData.dayEvents[getDayDateKey(today)] || [];
        const now = new Date();
        events.forEach(ev => {
          if (!ev.time) return;
          const [h, m] = ev.time.split(':').map(Number);
          const evTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, m, 0);
          const diffMins = Math.floor((evTime - now) / 60000);
          if (diffMins >= 0 && diffMins <= 60) {
            dismissedReminderIds.add(ev.id);
          }
        });
        localStorage.setItem('progress_dismissed_reminders', JSON.stringify([...dismissedReminderIds]));
      } catch (err) {}

      const banner = document.getElementById('upcomingReminderBanner');
      if (banner) banner.classList.add('hidden');
      currentActiveBannerEventId = null;
      window.currentActiveBannerEventId = null;
    };

    const dismissBtn = document.getElementById('dismissReminderBannerBtn');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', window.dismissUpcomingReminderBanner);
    }

    // Open Today Button in 7-day row
    const openTodayAction = () => {
      const idx = getTodayIndexInCurrentWeek();
      window.openDayView(idx);
    };
    document.getElementById('openTodayViewBtn').addEventListener('click', openTodayAction);
    document.getElementById('floatingDayViewBtn').addEventListener('click', openTodayAction);

    // Day View Modal Navigation
    document.getElementById('dayPrevBtn').addEventListener('click', () => {
      activeDayIndex = (activeDayIndex + 6) % 7;
      renderDayViewModalContent();
    });

    document.getElementById('dayNextBtn').addEventListener('click', () => {
      activeDayIndex = (activeDayIndex + 1) % 7;
      renderDayViewModalContent();
    });

    document.getElementById('closeDayViewModal').addEventListener('click', () => hideModal('dayViewModal', 'dayViewCard'));
    document.getElementById('dayModalDoneBtn').addEventListener('click', () => hideModal('dayViewModal', 'dayViewCard'));

    // Add Event Form with Time & 1-Hour Alert Checkbox
    document.getElementById('addEventForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newEventInput');
      const timeInput = document.getElementById('newEventTimeInput');
      const alertCheck = document.getElementById('newEventAlertCheckbox');

      const added = window.addDayEvent(input.value, timeInput.value, alertCheck.checked);
      // Must run inside the tap, otherwise the phone blocks the calendar window.
      if (added && alertCheck.checked && !NATIVE) {
        const startsAt = new Date(`${added.dateKey}T${added.evt.time}:00`);
        if (startsAt > new Date()) window.openEventCalendar(added.evt.id, added.dateKey);
      }
      input.value = '';

      // Ask for notification permission if not yet decided
      if ('Notification' in window && Notification.permission === 'default') {
        requestNotificationPermission();
      }
    });

    // Sound Toggles
    const toggleSound = () => {
      trackerData.soundEnabled = !trackerData.soundEnabled;
      saveData();
      updateSoundUI();
      if (trackerData.soundEnabled) playTickSound(true);
    };
    document.getElementById('toggleSoundBtn').addEventListener('click', toggleSound);
    const modalSoundBtn = document.getElementById('modalSoundToggleBtn');
    if (modalSoundBtn) modalSoundBtn.addEventListener('click', toggleSound);

    // Quote Refresh
    document.getElementById('nextQuoteBtn').addEventListener('click', () => {
      updateQuote(currentQuoteIndex + 1);
    });

    // Filter Tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => {
          t.classList.remove('bg-coffee-800', 'text-cream-50', 'active', 'font-bold');
          t.classList.add('bg-white', 'text-coffee-600', 'border', 'border-cream-200', 'font-semibold');
        });
        tab.classList.remove('bg-white', 'text-coffee-600', 'border', 'border-cream-200', 'font-semibold');
        tab.classList.add('bg-coffee-800', 'text-cream-50', 'active', 'font-bold');

        activeFilter = tab.dataset.filter;
        renderGoalsCards();
      });
    });

    // Quick Template Chips
    document.querySelectorAll('.template-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.getElementById('goalNameInput').value = chip.dataset.name;
        document.getElementById('goalCategoryInput').value = chip.dataset.cat;
        document.getElementById('goalTimeInput').value = chip.dataset.time || 'Anytime';
        document.getElementById('goalTargetInput').value = chip.dataset.target || 5;
        selectedDays = new Set(chip.dataset.days ? chip.dataset.days.split(',').map(Number) : []);
        renderDayChips();
      });
    });

    document.getElementById('goalDayChips').addEventListener('click', (e) => {
      const button = e.target.closest('[data-day]');
      if (!button) return;
      const day = Number(button.dataset.day);
      if (!selectedDays.delete(day)) selectedDays.add(day);
      renderDayChips();
    });

    document.getElementById('goalRemindClear').addEventListener('click', () => {
      document.getElementById('goalRemindTimeInput').value = '';
    });

    document.getElementById('colorSwatches').addEventListener('click', (e) => {
      const button = e.target.closest('[data-color]');
      if (!button) return;
      document.getElementById('goalColorInput').value = button.dataset.color;
      renderSwatches();
    });

    // Day notes auto-save
    document.getElementById('dayNoteInput').addEventListener('input', (e) => {
      if (!trackerData.dayNotes) trackerData.dayNotes = {};
      const key = e.target.dataset.date;
      if (e.target.value) trackerData.dayNotes[key] = e.target.value;
      else delete trackerData.dayNotes[key];
      saveData();
    });

    // Weekly Note Auto-Save
    let noteTimeout = null;
    document.getElementById('weeklyNoteInput').addEventListener('input', (e) => {
      clearTimeout(noteTimeout);
      const badge = document.getElementById('savedNoteBadge');
      badge.textContent = 'Saving...';
      badge.className = 'text-[10px] text-caramel-600 font-bold';

      noteTimeout = setTimeout(() => {
        const weekKey = getWeekKey(currentDate);
        trackerData.notes[weekKey] = e.target.value;
        saveData();
        badge.textContent = 'Auto-saved';
        badge.className = 'text-[10px] text-coffee-500 font-medium';
      }, 400);
    });

    // Add Goal Modal
    const handleAdd = () => openGoalModal(false);
    document.getElementById('openAddGoalBtn').addEventListener('click', handleAdd);
    const emptyBtn = document.getElementById('emptyAddGoalBtn');
    if (emptyBtn) emptyBtn.addEventListener('click', handleAdd);

    document.getElementById('closeGoalModal').addEventListener('click', () => hideModal('goalModal', 'goalModalCard'));
    document.getElementById('cancelGoalModal').addEventListener('click', () => hideModal('goalModal', 'goalModalCard'));

    document.getElementById('goalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('goalIdInput').value;
      const name = document.getElementById('goalNameInput').value.trim();
      const target = Math.min(7, Math.max(1, parseInt(document.getElementById('goalTargetInput').value, 10) || 5));
      const category = document.getElementById('goalCategoryInput').value;
      const timeOfDay = document.getElementById('goalTimeInput').value;
      const color = document.getElementById('goalColorInput').value;
      const days = [...selectedDays].sort((a, b) => a - b);
      const remindBefore = document.getElementById('goalRemindInput').checked;
      const remindAt = document.getElementById('goalRemindTimeInput').value;
      const beforeAt = document.getElementById('goalBeforeTimeInput').value || '18:00';

      if (id) {
        const goal = trackerData.goals.find(g => g.id === id);
        if (goal) {
          goal.name = name;
          goal.target = target;
          goal.category = category;
          goal.timeOfDay = timeOfDay;
          goal.color = color;
          goal.days = days;
          goal.remindBefore = remindBefore;
          goal.remindAt = remindAt;
          goal.beforeAt = beforeAt;
        }
      } else {
        trackerData.goals.push({
          id: 'goal_' + Date.now(),
          name,
          target,
          category,
          timeOfDay,
          color,
          days,
          remindBefore,
          remindAt,
          beforeAt
        });
      }

      saveData();
      hideModal('goalModal', 'goalModalCard');
      renderAll();
    });

    // Settings
    document.getElementById('openSettingsBtn').addEventListener('click', () => showModal('settingsModal', 'settingsCard'));
    document.getElementById('closeSettingsModal').addEventListener('click', () => hideModal('settingsModal', 'settingsCard'));

    // Celebration
    document.getElementById('celebrateBtn').addEventListener('click', triggerCelebration);

    // Reset Sample
    document.getElementById('resetSampleDataBtn').addEventListener('click', () => {
      if (confirm('Load sample tasks? This will replace current entries.')) {
        trackerData = generateDefaultData();
        saveData();
        renderAll();
        hideModal('settingsModal', 'settingsCard');
      }
    });

    // Clear All
    document.getElementById('clearAllDataBtn').addEventListener('click', () => {
      if (confirm('Clear all tasks and history?')) {
        trackerData = { soundEnabled: true, notificationsEnabled: false, goals: [], logs: {}, notes: {}, dayNotes: {}, dayEvents: {} };
        saveData();
        renderAll();
        hideModal('settingsModal', 'settingsCard');
      }
    });

    // Force Reload & Clear Cache
    const forceBtn = document.getElementById('forceUpdateAppBtn');
    if (forceBtn) {
      forceBtn.addEventListener('click', () => {
        if ('caches' in window) {
          caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => {
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.getRegistrations().then(regs => {
                regs.forEach(r => r.unregister());
                window.location.reload(true);
              });
            } else {
              window.location.reload(true);
            }
          });
        } else {
          window.location.reload(true);
        }
      });
    }

    // Export Data JSON
    document.getElementById('exportDataBtn').addEventListener('click', () => {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(trackerData, null, 2));
      const dlAnchor = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      if (NATIVE) {
        shareBackup(`progress-backup-${dateStr}.json`, JSON.stringify(trackerData, null, 2));
        return;
      }
      dlAnchor.setAttribute('href', dataStr);
      dlAnchor.setAttribute('download', `weekly-progress-v6-${dateStr}.json`);
      dlAnchor.click();
    });

    // Import Data JSON
    document.getElementById('importFileInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result);
          if (imported && Array.isArray(imported.goals)) {
            trackerData = imported;
            if (!trackerData.dayEvents) trackerData.dayEvents = {};
            saveData();
            renderAll();
            hideModal('settingsModal', 'settingsCard');
            alert('Backup loaded successfully!');
          }
        } catch (err) {
          alert('Could not read backup file.');
        }
      };
      reader.readAsText(file);
    });

    // Backdrop click
    ['goalModal', 'settingsModal', 'dayViewModal'].forEach(id => {
      const modal = document.getElementById(id);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('opacity-0');
          setTimeout(() => modal.classList.add('hidden'), 200);
        }
      });
    });

    // Polling interval for reminders (every 20 seconds)
    setInterval(checkUpcomingEventReminders, 20000);
  }

  // --- START APP ---
  loadData();
  updateQuote();
  initEventListeners();
  applyWorkerNotifiedFlags().then(() => {
    syncRemindersToWorker();
    renderAll();
  });
  renderAll();

  // Re-check reminders the moment the app returns to the foreground
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      applyWorkerNotifiedFlags().then(checkUpcomingEventReminders);
      if (NATIVE) scheduleNativeSync();
    }
  });

  setUpCollege();
  if (NATIVE) setUpNativeScreen();
})();
