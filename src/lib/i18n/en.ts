export type Locale = "en" | "so";

export type Translations = {
  common: {
    brand: string;
    tagline: string;
    startFree: string;
    watchDemo: string;
    login: string;
    loadMore: string;
    loading: string;
    retry: string;
    all: string;
    join: string;
    calculate: string;
    startWorkout: string;
    active: string;
    progress: string;
    online: string;
    comingSoon: string;
    freeToDownload: string;
    poweredBy: string;
    showing: string;
    of: string;
    exercises: string;
    matching: string;
  };
  nav: {
    features: string;
    aiCoach: string;
    exercises: string;
    challenges: string;
    nutrition: string;
    pricing: string;
    faq: string;
    download: string;
    toggleMenu: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    aiPowered: string;
    cameraTracking: string;
    smartNutrition: string;
    todaysWorkout: string;
    workoutName: string;
    exercises: string[];
    caloriesBurned: string;
    streak: string;
    streakDays: string;
  };
  trusted: {
    title: string;
    comingSoon: string;
  };
  features: {
    badge: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
  };
  aiDemo: {
    badge: string;
    title: string;
    subtitle: string;
    coachName: string;
    greeting: string;
    placeholder: string;
    suggestions: string[];
    response: string;
    plans: {
      default: { plan: string; items: string[] };
      lose: { plan: string; items: string[] };
      muscle: { plan: string; items: string[] };
      beginner: { plan: string; items: string[] };
    };
  };
  camera: {
    badge: string;
    title: string;
    subtitle: string;
    steps: string[];
    cameraActive: string;
    reps: string;
    perfectForm: string;
    xpEarned: string;
  };
  exerciseLib: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    couldNotLoad: string;
    failedLoad: string;
    bodyweight: string;
    targetMuscles: string;
    equipment: string;
    instructions: string;
    secondaryMuscles: string;
  };
  challenges: {
    badge: string;
    title: string;
    subtitle: string;
    joinChallenge: string;
    level: string;
    pushups: string;
    completed: string;
    rewards: { xp: string; coins: string; badges: string; streak: string };
    levels: { reps: number; xp: number }[];
  };
  nutrition: {
    badge: string;
    title: string;
    subtitle: string;
    target: string;
    macros: { calories: string; protein: string; water: string; glasses: string };
    recipesTitle: string;
    foods: { name: string; protein: string }[];
  };
  workoutCats: {
    badge: string;
    title: string;
    categories: { name: string; count: string }[];
  };
  progress: {
    badge: string;
    title: string;
    weeklyActivity: string;
    stats: { label: string; unit: string; change: string }[];
    months: string[];
  };
  gamification: {
    badge: string;
    title: string;
    subtitle: string;
    weeklyRankings: string;
    dayStreak: string;
    badges: string[];
    leaderboard: { name: string }[];
  };
  testimonials: {
    badge: string;
    title: string;
    items: { name: string; role: string; text: string; type: string }[];
  };
  calculators: {
    badge: string;
    title: string;
    tabs: { bmi: string; calories: string; water: string; macros: string };
    weight: string;
    height: string;
    age: string;
    gender: string;
    male: string;
    female: string;
    results: {
      bmi: string;
      underweight: string;
      normal: string;
      overweight: string;
      obese: string;
      dailyCalories: string;
      dailyWater: string;
      macros: string;
    };
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    monthly: string;
    annual: string;
    annualSave: string;
    mostPopular: string;
    plans: {
      name: string;
      description: string;
      features: string[];
      missing: string[];
      cta: string;
      period: string;
    }[];
  };
  faq: {
    badge: string;
    title: string;
    items: { q: string; a: string }[];
  };
  download: {
    badge: string;
    title: string;
    subtitle: string;
    appStore: string;
    googlePlay: string;
    requirements: string;
    scanToDownload: string;
    scanHint: string;
  };
  newsletter: {
    title: string;
    subtitle: string;
    placeholder: string;
    successTitle: string;
    successSubtitle: string;
  };
  footer: {
    description: string;
    copyright: string;
    sections: { company: string; resources: string; support: string; legal: string };
    links: {
      company: string[];
      resources: string[];
      support: string[];
      legal: string[];
    };
  };
};

export const en: Translations = {
  common: {
    brand: "SomFit",
    tagline: "Train Smarter. Live Stronger. Powered by AI.",
    startFree: "Start Free",
    watchDemo: "Watch Demo",
    login: "Login",
    loadMore: "Load More",
    loading: "Loading...",
    retry: "Retry",
    all: "All",
    join: "Join",
    calculate: "Calculate",
    startWorkout: "Start Workout",
    active: "Active",
    progress: "Progress",
    online: "Online",
    comingSoon: "Coming Soon",
    freeToDownload: "Free to download",
    poweredBy: "Powered by",
    showing: "Showing",
    of: "of",
    exercises: "exercises",
    matching: "matching",
  },
  nav: {
    features: "Features",
    aiCoach: "AI Coach",
    exercises: "Exercises",
    challenges: "Challenges",
    nutrition: "Nutrition",
    pricing: "Pricing",
    faq: "FAQ",
    download: "Download",
    toggleMenu: "Toggle menu",
  },
  hero: {
    badge: "Africa's #1 AI Fitness Platform",
    title: "Your AI Fitness Coach.",
    titleHighlight: "Available 24/7.",
    subtitle:
      "Personalized workouts, smart nutrition, camera-powered exercise tracking, and AI coaching—all in one app.",
    aiPowered: "AI Powered",
    cameraTracking: "Camera Tracking",
    smartNutrition: "Smart Nutrition",
    todaysWorkout: "Today's Workout",
    workoutName: "Upper Body Blast",
    exercises: ["Push-ups × 20", "Pull-ups × 15", "Dumbbell Press × 12", "Plank 60s"],
    caloriesBurned: "Calories Burned",
    streak: "Streak",
    streakDays: "14 days",
  },
  trusted: {
    title: "Trusted by fitness enthusiasts across Africa",
    comingSoon: "Coming Soon — Gyms · Trainers · Wellness Centers",
  },
  features: {
    badge: "AI Features",
    title: "Intelligence That Moves You Forward",
    subtitle: "Six powerful AI modules working together to transform your fitness journey.",
    items: [
      { title: "AI Coach", description: "24/7 personalized coaching that adapts to your progress, goals, and schedule." },
      { title: "AI Meal Planner", description: "Smart nutrition plans featuring Somali foods and healthy recipes tailored to your macros." },
      { title: "AI Workout Generator", description: "Custom workouts generated instantly based on your equipment, time, and fitness level." },
      { title: "AI Progress Analysis", description: "Deep insights into your fitness journey with predictive analytics and trend detection." },
      { title: "AI Motivation", description: "Personalized encouragement and reminders that keep you consistent and engaged." },
      { title: "AI Recommendations", description: "Smart suggestions for exercises, meals, and recovery based on your unique profile." },
    ],
  },
  aiDemo: {
    badge: "Interactive Demo",
    title: "Try the AI Coach",
    subtitle: "Chat with SomFit AI and watch it create personalized workout plans, meal plans, and daily goals in seconds.",
    coachName: "SomFit AI Coach",
    greeting: "Hi! I'm your SomFit AI Coach. Tell me your fitness goal and I'll create a personalized plan instantly.",
    placeholder: "Tell me your fitness goal...",
    suggestions: ["I want to lose 10kg", "Build muscle mass", "I'm a complete beginner"],
    response: "Great goal! I've created your personalized plan:",
    plans: {
      default: { plan: "Custom Fitness Plan", items: ["Workout Plan", "Meal Plan", "Daily Goal"] },
      lose: { plan: "Weight Loss Program", items: ["HIIT Workout Plan (4x/week)", "1800 cal Meal Plan", "Daily 10,000 steps goal"] },
      muscle: { plan: "Muscle Building Program", items: ["Strength Training (5x/week)", "3200 cal High-Protein Plan", "Progressive overload tracking"] },
      beginner: { plan: "Beginner Friendly Plan", items: ["Bodyweight Workouts (3x/week)", "Balanced 2000 cal Meal Plan", "Daily 20-min walk goal"] },
    },
  },
  camera: {
    badge: "Camera AI",
    title: "Real-Time Exercise Tracking",
    subtitle: "Our AI uses your camera to count reps, correct your form, and keep you motivated—no extra equipment needed.",
    steps: ["Camera Opens", "Push-ups Detected", "AI Counts Reps", "Posture Corrected", "Challenge Complete!"],
    cameraActive: "Camera AI Active",
    reps: "Reps",
    perfectForm: "Perfect form detected!",
    xpEarned: "+50 XP Earned!",
  },
  exerciseLib: {
    badge: "Exercise Library",
    title: "2,000+ Exercises at Your Fingertips",
    subtitle: "Real GIFs, instructions, and muscle data — browse by body part or search by name.",
    searchPlaceholder: "Search exercises (e.g. push up, squat)...",
    couldNotLoad: "Could not load categories",
    failedLoad: "Failed to load exercises. Please try again.",
    bodyweight: "Bodyweight",
    targetMuscles: "Target Muscles",
    equipment: "Equipment",
    instructions: "Instructions",
    secondaryMuscles: "Secondary",
  },
  challenges: {
    badge: "Challenges",
    title: "30-Day Pushup Challenge",
    subtitle: "Level up your fitness with gamified challenges. Earn XP, coins, badges, and climb the leaderboard.",
    joinChallenge: "Join Challenge",
    level: "Level",
    pushups: "Pushups",
    completed: "Completed",
    rewards: { xp: "XP Points", coins: "Coins", badges: "Badges", streak: "Streak" },
    levels: [
      { reps: 10, xp: 50 }, { reps: 20, xp: 100 }, { reps: 30, xp: 150 },
      { reps: 40, xp: 200 }, { reps: 50, xp: 300 },
    ],
  },
  nutrition: {
    badge: "Nutrition Intelligence",
    title: "Smart Nutrition, Somali Flavors",
    subtitle: "Track macros, discover healthy Somali recipes, and get AI-powered meal plans that fit your culture and goals.",
    target: "Target",
    macros: { calories: "Calories", protein: "Protein", water: "Water", glasses: "glasses" },
    recipesTitle: "Somali Healthy Recipes",
    foods: [
      { name: "Canjeero & Suqaar", protein: "28g protein" },
      { name: "Bariis & Hilib", protein: "35g protein" },
      { name: "Sambusa (Baked)", protein: "8g protein" },
      { name: "Maraq & Rooti", protein: "18g protein" },
      { name: "Muufo & Fish", protein: "32g protein" },
      { name: "Shaah & Dates", protein: "2g protein" },
    ],
  },
  workoutCats: {
    badge: "Workout Categories",
    title: "Every Style, Every Goal",
    categories: [
      { name: "Strength", count: "120 workouts" },
      { name: "Cardio", count: "85 workouts" },
      { name: "Yoga", count: "60 workouts" },
      { name: "HIIT", count: "95 workouts" },
      { name: "Stretching", count: "45 workouts" },
      { name: "Mobility", count: "40 workouts" },
      { name: "Home Workout", count: "150 workouts" },
      { name: "Gym Workout", count: "200 workouts" },
    ],
  },
  progress: {
    badge: "Progress Dashboard",
    title: "Track Every Milestone",
    weeklyActivity: "Weekly Activity",
    stats: [
      { label: "Weight", unit: "kg", change: "-2.3kg" },
      { label: "Calories Burned", unit: "this month", change: "+18%" },
      { label: "Workout Time", unit: "hours", change: "+3hrs" },
      { label: "Level", unit: "Fitness Pro", change: "2,450 XP" },
    ],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  gamification: {
    badge: "Gamification",
    title: "Compete & Celebrate",
    subtitle: "Earn XP, collect badges, and climb the leaderboard. Fitness has never been this fun.",
    weeklyRankings: "Weekly Rankings",
    dayStreak: "day streak",
    badges: ["First Workout", "7-Day Streak", "100 Pushups", "Level 10", "Goal Crusher", "Nutrition Pro"],
    leaderboard: [
      { name: "Ahmed H." }, { name: "Fatima A." }, { name: "Omar K." },
      { name: "Aisha M." }, { name: "Hassan B." },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "Loved by Thousands",
    items: [
      { name: "Ahmed Hassan", role: "Personal Trainer", type: "Trainer", text: "SomFit transformed how I train my clients. The AI coach handles personalization while I focus on form correction. Game changer for African fitness." },
      { name: "Fatima Ali", role: "Gym Member", type: "Weight Loss", text: "Lost 12kg in 4 months using SomFit's meal plans with Somali recipes. Finally an app that understands our food culture!" },
      { name: "Omar Khalid", role: "Bodybuilder", type: "Bodybuilder", text: "The camera AI rep counting is incredibly accurate. I use it daily for my pushup challenges. The gamification keeps me hooked." },
      { name: "Aisha Mohamed", role: "Busy Professional", type: "Home Workout", text: "As a working mom, I needed quick home workouts. SomFit generates perfect 20-minute sessions. My streak is 45 days strong!" },
    ],
  },
  calculators: {
    badge: "Tools",
    title: "Fitness Calculators",
    tabs: { bmi: "BMI", calories: "Calories", water: "Water", macros: "Macros" },
    weight: "Weight (kg)",
    height: "Height (cm)",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    results: {
      bmi: "BMI",
      underweight: "Underweight",
      normal: "Normal",
      overweight: "Overweight",
      obese: "Obese",
      dailyCalories: "Daily Calories",
      dailyWater: "Daily Water",
      macros: "Protein & Fat",
    },
  },
  pricing: {
    badge: "Pricing",
    title: "Choose Your Plan",
    subtitle: "Start free, upgrade when you're ready.",
    monthly: "Monthly",
    annual: "Annual",
    annualSave: "-20%",
    mostPopular: "Most Popular",
    plans: [
      { name: "Free", description: "Get started with basic features", period: "forever", features: ["5 workouts/week", "Basic AI coach", "Exercise library", "Community access"], missing: ["Camera AI", "Meal plans", "Challenges", "Analytics"], cta: "Start Free" },
      { name: "Premium", description: "Everything you need to transform", period: "/month", features: ["Unlimited workouts", "Full AI coach", "Camera AI tracking", "Meal plans", "All challenges", "Progress analytics"], missing: ["Priority support", "Custom programs"], cta: "Go Premium" },
      { name: "Pro", description: "For serious athletes", period: "/month", features: ["Everything in Premium", "Custom programs", "Priority AI coach", "Advanced analytics", "Wearable sync", "Priority support"], missing: [], cta: "Go Pro" },
      { name: "Enterprise", description: "For gyms and organizations", period: "", features: ["Unlimited members", "Coach dashboard", "Custom branding", "API access", "Dedicated support", "Analytics suite"], missing: [], cta: "Contact Sales" },
    ],
  },
  faq: {
    badge: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      { q: "What is SomFit?", a: "SomFit is Africa's first AI-powered fitness platform combining intelligent coaching, personalized workout plans, camera-based exercise tracking, nutrition guidance, and gamified fitness challenges." },
      { q: "Is SomFit free to use?", a: "Yes! SomFit offers a free tier with 5 workouts per week, basic AI coaching, and access to our exercise library. Premium plans unlock unlimited features." },
      { q: "How does Camera AI work?", a: "SomFit uses your device camera with advanced pose estimation to count reps, analyze form, and provide real-time feedback—all processed on-device for privacy." },
      { q: "Does SomFit support Somali foods?", a: "Absolutely! Our AI meal planner includes traditional Somali dishes like canjeero, bariis, suqaar, and more with accurate nutritional information." },
      { q: "Can I use SomFit at home without equipment?", a: "Yes! SomFit offers extensive home workout programs using bodyweight exercises. The AI adapts workouts based on available equipment." },
      { q: "How do challenges and gamification work?", a: "Complete daily challenges to earn XP, coins, and badges. Climb weekly and monthly leaderboards to compete with the community." },
      { q: "Is my data secure?", a: "Your privacy is our priority. Camera processing happens on-device, and all personal data is encrypted and stored securely." },
      { q: "Can personal trainers use SomFit?", a: "Yes! Our Pro and Enterprise plans include coach dashboards for managing clients, creating custom programs, and tracking progress." },
      { q: "What devices are supported?", a: "SomFit is available on iOS and Android smartphones. A web dashboard is coming soon for desktop access." },
      { q: "How accurate is the AI coach?", a: "Our AI is trained on millions of fitness data points and continuously improves. It adapts to your feedback and progress over time." },
    ],
  },
  download: {
    badge: "Download",
    title: "Get SomFit on Your Phone",
    subtitle: "Download the app and start your AI-powered fitness journey today. Available on iOS and Android.",
    appStore: "App Store",
    googlePlay: "Google Play",
    requirements: "iOS 15+ & Android 10+",
    scanToDownload: "Scan to Download",
    scanHint: "Point your camera at the QR code",
  },
  newsletter: {
    title: "Stay in the Loop",
    subtitle: "Get fitness tips, new features, and exclusive challenges delivered to your inbox.",
    placeholder: "Enter your email",
    successTitle: "You're in!",
    successSubtitle: "Thanks for subscribing to SomFit updates.",
  },
  footer: {
    description: "Africa's first AI-powered fitness platform. Train smarter, live stronger.",
    copyright: "All rights reserved.",
    sections: { company: "Company", resources: "Resources", support: "Support", legal: "Legal" },
    links: {
      company: ["About", "Careers", "Press", "Blog"],
      resources: ["Exercise Library", "Nutrition Guide", "Help Center", "API Docs"],
      support: ["Contact Us", "FAQ", "Community", "Status"],
      legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    },
  },
};
