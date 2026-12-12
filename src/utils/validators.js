export function validateActivity(activity) {
  const errors = {};

  if (!activity.title?.trim()) {
    errors.title = 'A title is required.';
  }

  if (Number(activity.duration) < 0 || !Number.isFinite(Number(activity.duration))) {
    errors.duration = 'Duration must be a valid non-negative number.';
  }

  if (Number(activity.cost) < 0 || !Number.isFinite(Number(activity.cost))) {
    errors.cost = 'Cost must be a valid non-negative number.';
  }

  return errors;
}
