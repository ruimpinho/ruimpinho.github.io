// A simulated summer day that follows the rules of the real automation: hot water first,
// then the car takes whatever is left. One value per 15-minute net metering period, in watts.
export interface Period { time: string; solar: number; home: number; oven: number; heater: number; car: number; amps: number }

const VOLTS = 230;
const PEAK = 2300;
// Share of the clear-sky production left when a cloud passes, by time of day.
const clouds: Record<number, number> = { 15: 0.75, 15.25: 0.42, 15.5: 0.6, 16.75: 0.7, 17: 0.45, 17.25: 0.75 };

const within = (hour: number, from: number, to: number) => hour >= from && hour < to;

export const summerDay: Period[] = Array.from({ length: 48 }, (_, i) => {
  const hour = 8 + i / 4;
  const clear = PEAK * Math.sin((Math.PI * (hour - 6.5)) / 14) ** 1.4;
  const solar = Math.round(clear * (clouds[hour] ?? 1));
  // Fridge and standby all day; lamps, lights and the TV in the evening.
  const home = hour < 18.5 ? 230 : 375;
  const heater = within(hour, 10, 11.5) ? 1000 : 0;
  const oven = within(hour, 13, 13.75) ? 2000 : 0;
  const surplus = solar - home - heater - oven;
  // Below 1 A the car stays paused.
  const car = surplus >= VOLTS ? surplus : 0;
  const time = `${Math.floor(hour)}:${String((hour % 1) * 60).padStart(2, '0')}`;
  return { time, solar, home, oven, heater, car, amps: Math.round((car / VOLTS) * 10) / 10 };
});
