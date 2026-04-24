/**
 * Mock Backend Service simulating GCP Vertex AI & Context Engine
 * In a real application, this would run on Cloud Functions/Dataflow and use BigQuery models.
 */

// Simulates incoming context streams (wearable, location, time)
export const getCurrentContext = () => {
  const currentHour = new Date().getHours();
  let timeContext = 'Morning';
  if (currentHour >= 12 && currentHour < 17) timeContext = 'Afternoon';
  if (currentHour >= 17 && currentHour < 21) timeContext = 'Evening';
  if (currentHour >= 21 || currentHour < 5) timeContext = 'Late Night';

  return {
    time: timeContext,
    location: 'Downtown / Office District',
    activityLevel: 'Low (Sedentary for 3 hours)',
    recentMeals: ['Coffee', 'Pastry'],
  };
};

// Simulates Vertex AI recommendation inference
export const getAIRecommendations = (context) => {
  // Mock logic based on context
  if (context.time === 'Afternoon' && context.activityLevel.includes('Low')) {
    return [
      {
        id: 1,
        type: 'prediction',
        context: 'AI Prediction',
        time: 'Just now',
        message: 'You usually crave sugar around 3 PM when sedentary. We detected a local smoothie bar nearby. Want a healthier energy boost?',
        actionLabel: 'View Map',
        severity: 'warning'
      }
    ];
  }

  if (context.time === 'Late Night') {
    return [
      {
        id: 2,
        type: 'nudge',
        context: 'Habit Alert',
        time: 'Just now',
        message: 'Late night cravings detected based on your historical patterns. Drinking a glass of water and waiting 10 minutes often helps.',
        actionLabel: 'Log Water',
        severity: 'info'
      }
    ];
  }

  return [
    {
      id: 3,
      type: 'suggestion',
      context: 'Lunch Time',
      time: '10 mins ago',
      message: 'Based on your recent carb-heavy breakfast, a high-protein lunch will balance your energy for the rest of the day.',
      actionLabel: 'Find Options',
      severity: 'info'
    }
  ];
};

// Simulates Food Environment Map data
export const getNearbyHealthyOptions = () => {
  return [
    { id: 'f1', name: 'Green Bowl Eatery', distance: '0.2 mi', matchScore: '98%' },
    { id: 'f2', name: 'Protein Bar & Kitchen', distance: '0.4 mi', matchScore: '92%' },
    { id: 'f3', name: 'Fresh Catch Poke', distance: '0.5 mi', matchScore: '85%' },
  ];
};
