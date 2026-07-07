/**
 * statsCalculator.js
 * Utility functions for calculating dynamic task statistics.
 */

// Helper to get start of a day
const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

/**
 * Calculate Current Streak (consecutive days with at least 1 completed task)
 */
export const calculateStreak = (tasks) => {
  const completedTasks = tasks.filter(t => t.status === 'Completed' && t.completedAt);
  
  if (completedTasks.length === 0) return 0;

  // Group completions by unique days
  const completedDates = new Set();
  completedTasks.forEach(t => {
    completedDates.add(startOfDay(new Date(t.completedAt)).getTime());
  });

  let streak = 0;
  let currentDate = startOfDay(new Date());

  // Check today
  if (completedDates.has(currentDate.getTime())) {
    streak++;
    currentDate.setDate(currentDate.getDate() - 1);
  } else {
    // If no task completed today, check if yesterday had one (streak is still alive if they completed one yesterday)
    currentDate.setDate(currentDate.getDate() - 1);
    if (!completedDates.has(currentDate.getTime())) {
      return 0; // No tasks today or yesterday -> streak broken
    }
  }

  // Count backwards
  while (completedDates.has(currentDate.getTime())) {
    streak++;
    currentDate.setDate(currentDate.getDate() - 1);
  }

  return streak;
};

/**
 * Calculate Productivity Trend (% increase/decrease this week vs last week)
 */
export const calculateProductivityTrend = (tasks) => {
  const completedTasks = tasks.filter(t => t.status === 'Completed' && t.completedAt);
  
  const now = new Date();
  const startOfThisWeek = new Date(now);
  startOfThisWeek.setDate(now.getDate() - now.getDay()); // Sunday
  startOfThisWeek.setHours(0, 0, 0, 0);

  const startOfLastWeek = new Date(startOfThisWeek);
  startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);

  let thisWeekCount = 0;
  let lastWeekCount = 0;

  completedTasks.forEach(t => {
    const completedDate = new Date(t.completedAt);
    if (completedDate >= startOfThisWeek) {
      thisWeekCount++;
    } else if (completedDate >= startOfLastWeek && completedDate < startOfThisWeek) {
      lastWeekCount++;
    }
  });

  if (lastWeekCount === 0) {
    return thisWeekCount > 0 ? 100 : 0; // If last week 0 and this week > 0, 100% up
  }

  return Math.round(((thisWeekCount - lastWeekCount) / lastWeekCount) * 100);
};

/**
 * Get Completion Velocity (last 7 days counts)
 * Returns array like [{ day: 'Mon', count: 2, height: '30%' }, ...]
 */
export const getCompletionVelocity = (tasks) => {
  const completedTasks = tasks.filter(t => t.status === 'Completed' && t.completedAt);
  
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  
  const velocityData = [];
  let maxCount = 1; // avoid division by zero

  // Go back 6 days + today = 7 days
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    d.setHours(0,0,0,0);
    
    // count tasks for this day
    const count = completedTasks.filter(t => {
      const cDate = new Date(t.completedAt);
      cDate.setHours(0,0,0,0);
      return cDate.getTime() === d.getTime();
    }).length;

    if (count > maxCount) maxCount = count;

    velocityData.push({
      day: days[d.getDay()],
      count,
      isToday: i === 0,
    });
  }

  // Calculate height percentages
  return velocityData.map(data => ({
    ...data,
    height: `${Math.max((data.count / maxCount) * 100, 10)}%` // min 10% height to show a small bar
  }));
};

/**
 * Get Priority Distribution
 */
export const getPriorityDistribution = (tasks) => {
  const total = tasks.length;
  if (total === 0) return { High: 0, Medium: 0, Low: 0 };

  let high = 0, medium = 0, low = 0;
  
  tasks.forEach(t => {
    if (t.priority === 'High') high++;
    else if (t.priority === 'Medium') medium++;
    else low++;
  });

  return {
    High: Math.round((high / total) * 100),
    Medium: Math.round((medium / total) * 100),
    Low: Math.round((low / total) * 100),
  };
};

/**
 * Calculate Daily Capacity based on Target (default 5)
 * Returns percentage (0-100)
 */
export const calculateDailyCapacity = (tasks, dailyTarget = 5) => {
  const pendingTasks = tasks.filter(t => t.status !== 'Completed');
  // Assume tasks without due date or due today count towards daily capacity
  const today = startOfDay(new Date()).getTime();
  
  const todayTasks = pendingTasks.filter(t => {
    if (!t.dueDate) return true;
    return startOfDay(new Date(t.dueDate)).getTime() === today;
  });

  const percent = Math.round((todayTasks.length / dailyTarget) * 100);
  return Math.min(percent, 100); // cap at 100% for progress rings
};
