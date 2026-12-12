const categories = ['Transit', 'Food', 'Sightseeing', 'Hotel', 'Activity'];
const examples = ['Explore local market', 'Try a traditional breakfast', 'Walk along the river', 'Visit a historic site', 'Coffee break', 'Transfer to next location', 'Dinner reservation'];
const key = 'smart-trip-planner-v1';
const state = JSON.parse(localStorage.getItem(key) || '{}');
const days = state.days || [];
const activities = Array.from({ length: 520 }, (_, i) => ({ id: crypto.randomUUID(), dayId: days[i % Math.max(days.length, 1)]?.id || null, title: `${examples[i % examples.length]} ${i + 1}`, notes: 'Seeded sample activity for performance testing.', duration: 30 + (i % 6) * 15, cost: (i % 12) * 25, category: categories[i % categories.length], version: 1, lastModifiedAt: new Date().toISOString() }));
localStorage.setItem(key, JSON.stringify({ ...state, activities }));
console.log('Seeded 520 activities. Refresh the app to load them.');
