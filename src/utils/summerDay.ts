// A simulated summer day that follows the rules of the real automation: the water heater first,
// then the EV takes whatever is left. One value per 15-minute net metering period, in watts.
export interface Period { time: string; solar: number; home: number; oven: number; heater: number; ev: number; fixedHeater: number; fixedEv: number; unused: number; wasted: number }

const VOLTS = 230;
const PEAK = 2300;
// Share of the clear-sky production left when a cloud passes, by time of day.
const clouds: Record<number, number> = {
  9.75: 0.5, 10.25: 0.6, 10.5: 0.45, 11: 0.5, 11.5: 0.45, 11.75: 0.6, 14.25: 0.45, 14.5: 0.7, 15.25: 0.5, 16: 0.45, 16.25: 0.6, 17.25: 0.45,
};
// Average power of each period. The automation pauses the 1,000 W heater under clouds, and the oven takes about 2,000 W for an hour.
// Both cases add up to 2 kWh of hot water.
const heaterOn: Record<number, number> = { 10: 1000, 10.25: 550, 10.5: 500, 10.75: 1000, 11: 550, 11.25: 1000, 11.5: 700, 11.75: 700, 12: 1000, 12.25: 1000 };
const ovenOn: Record<number, number> = { 13: 1950, 13.25: 1950, 13.5: 2050, 13.75: 2050 };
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
  // Without the automation, the EV charges at 5 A from 9:00 to 18:00 and the water heats from 10:00 to 12:00, whatever the sun does.
  const fixedEv = hour >= 9 && hour < 18 ? 5 * VOLTS : 0;
  const fixedHeater = hour >= 10 && hour < 12 ? 1000 : 0;
  const time = `${Math.floor(hour)}:${String((hour % 1) * 60).padStart(2, '0')}`;
  return {
    time, solar, home, oven, heater, ev, fixedHeater, fixedEv,
    unused: Math.max(solar - home - oven - fixedHeater - fixedEv, 0), // without the automation
    wasted: Math.max(solar - home - oven - heater - ev, 0), // with it
  };
});
