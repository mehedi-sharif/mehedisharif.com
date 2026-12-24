// Mehedi's working hours. Overnight requests wait until morning instead of waking him.
export const TIME_ZONE = "Asia/Dhaka";
const WAKES_AT_HOUR = 8; // Asleep from 12 AM to 8 AM.
const MINUTE = 60_000;
const CHECK_DELAY = 30 * MINUTE;

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function localTime(ms, timeZone = TIME_ZONE) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(ms);
}

export function isTimeZone(value) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

// Returns `ms` itself while Mehedi is awake, otherwise the next 8 AM in Dhaka.
export function whenAwake(ms) {
  const [hour, minute] = clock.format(ms).split(":").map(Number);
  if (hour >= WAKES_AT_HOUR) return ms;
  const startOfMinute = ms - (ms % MINUTE);
  return startOfMinute + ((WAKES_AT_HOUR - hour) * 60 - minute) * MINUTE;
}

export const isAsleep = (ms) => whenAwake(ms) !== ms;

// When a client's agent should look for a reply, skipping the hours he is asleep.
export function nextCheck(ms) {
  const later = ms + CHECK_DELAY;
  const awake = whenAwake(later);
  return awake === later ? later : awake + CHECK_DELAY;
}

export function availability(ms) {
  const asleep = isAsleep(ms);
  return {
    time_zone: `${TIME_ZONE} (UTC+6)`,
    local_time: localTime(ms),
    awake_hours: "8 AM to 12 AM",
    asleep_now: asleep,
    ...(asleep && { back_at: new Date(whenAwake(ms)).toISOString() }),
  };
}
