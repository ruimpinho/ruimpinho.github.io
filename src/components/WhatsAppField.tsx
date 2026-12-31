import React, { FC, useEffect, useRef, useState } from 'react';
import { callingCode, countries, flag, phoneError, readPhone, visitorCountry } from '../utils/phone';

// One box with the country code and the number, with the country already chosen from the visitor's time zone. The form reads the full number from the hidden field.
const WhatsAppField: FC = () => {
  const [list, setList] = useState<ReturnType<typeof countries>>([]);
  const [country, setCountry] = useState('');
  const [number, setNumber] = useState('');
  const input = useRef<HTMLInputElement>(null);

  // The built page has no visitor yet, so the list is filled in the browser.
  useEffect(() => { setList(countries()); setCountry(visitorCountry()); }, []);
  useEffect(() => { input.current?.setCustomValidity(phoneError(number, country)); }, [number, country]);

  const phone = number.trim() && !phoneError(number, country) ? readPhone(number, country) : null;
  const code = callingCode(country);

  // A code typed or pasted with the number moves to the country, and only the number stays.
  const tidy = () => { if (phone) { setCountry(phone.country); setNumber(phone.national); } };

  return (
    <div className="wide whatsapp" role="group" aria-labelledby="whatsapp-label">
      <span id="whatsapp-label">WhatsApp <small>(optional) Prefer to chat? Leave your number and I will write to you there.</small></span>
      <div className="number">
        {/* The list lies unseen over the flag and code, so it opens as the usual list of each device. */}
        <div className="country">
          <span aria-hidden="true">{code ? <><i>{flag(country)}</i>+{code}</> : 'Country'}<svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4l4 4 4-4" /></svg></span>
          <select aria-label="Country code" autoComplete="country" value={country} onChange={(event) => setCountry(event.target.value)}>
            <option value="">Country</option>
            {list.map(({ id, code: dial, name }) => <option key={id} value={id}>{`${name} (+${dial})`}</option>)}
          </select>
        </div>
        <input ref={input} type="tel" aria-label="WhatsApp number, without the country code" autoComplete="tel-national" maxLength={30} placeholder="Your number" value={number} onChange={(event) => setNumber(event.target.value)} onBlur={tidy} />
      </div>
      <input type="hidden" name="whatsapp" value={phone ? `${callingCode(phone.country)}${phone.national}` : ''} />
    </div>
  );
};

export default WhatsAppField;
