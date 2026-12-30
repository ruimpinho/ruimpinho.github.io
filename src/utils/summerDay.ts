// A simulated summer day that follows the rules of the real automation: the water heater first,
// then the EV takes whatever is left. One value per 15-minute net metering period, in watts.
export interface Period { time: string; solar: number; home: number; oven: number; heater: number; ev: number; amps: number; fixed: number; unused: number; bought: number; wasted: number }

const VOLTS = 230;
const PEAK = 2300;
// Share of the clear-sky production left when a cloud passes, by time of day.
const clouds: Record<number, number> = {
  8.75: 0.6, 9.75: 0.5, 10.75: 0.75, 11.75: 0.5, 12: 0.65, 14.25: 0.45, 14.5: 0.7, 15.25: 0.5, 16: 0.45, 16.25: 0.6, 17.25: 0.45,
};
// Average power of each period. Heating starts and ends partway through one, and the oven's thermostat cycles.
const heaterOn: Record<number, number> = { 10: 450, 10.25: 1000, 10.5: 1000, 10.75: 1000, 11: 1000, 11.25: 1000, 11.5: 300 };
const ovenOn: Record<number, number> = { 13: 1400, 13.25: 1100, 13.5: 700 };
const standby = [110, 135, 120, 150, 125, 140, 115];

export const summerDay: Period[] = Array.from({ length: 48 }, (_, i) => {
  const hour = 8 + i / 4;
  const clear = PEAK * Math.sin((Math.PI * (hour - 6.5)) / 14) ** 1.4;
  const solar = Math.round(clear * (clouds[hour] ?? 1));
  // The fridge runs for half an hour in every hour; lamps, lights and the TV come on in the evening.
  const home = standby[i % standby.length] + (i % 4 < 2 ? 200 : 0) + (hour < 18.5 ? 0 : 150);
  const heater = heaterOn[hour] ?? 0;
  const oven = ovenOn[hour] ?? 0;
  // The charger only accepts whole amps, so a little is always left over.
  const amps = Math.max(Math.floor((solar - home - heater - oven) / VOLTS), 0);
  const ev = amps * VOLTS;
  // Without the automation, the EV charges at 5 A from 9:00 to 18:00, whatever the sun does.
  const fixed = hour >= 9 && hour < 18 ? 5 * VOLTS : 0;
  const time = `${Math.floor(hour)}:${String((hour % 1) * 60).padStart(2, '0')}`;
  return {
    time, solar, home, oven, heater, ev, amps, fixed,
    unused: Math.max(solar - home - oven - fixed, 0), // without the automation
    bought: Math.max(home + oven + fixed - solar, 0),
    wasted: Math.max(solar - home - oven - heater - ev, 0), // with it
  };
});
