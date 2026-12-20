import React from 'react';
import IEEELogo from 'assets/windowsIcons/IEEE.png';
import IEEECoChairs from 'assets/tomipics/IEEECoChairs.jpg';
import UBCOIEEE2022 from 'assets/tomipics/UBCOIEEE2022.png';

export default function BassAmp() {
  return (
    <div>
      <div
        className="side-by-side"
        style={{ justifyContent: 'space-between', alignItems: 'center' }}
      >
        <div>
          <h1>i love the IEEE </h1>
        </div>
        <div>
          <img
            style={{ width: '50px' }}
            className="com__content__right__card__img"
            src={IEEELogo}
            alt="IEEE Logo"
          />
        </div>
      </div>

      <div
        className="side-by-side"
        style={{
          margin: '0 auto 14px',
          maxWidth: '100%',
        }}
      >
        <div className="image-card" style={{ width: '600px' }}>
          <img src={UBCOIEEE2022} alt="UBCO IEEE 2022" />
          <span>Me as UBCO IEEE Secretary & Event Coordinatior (2022-25)</span>
        </div>
        <div className="image-card" style={{ width: '600px' }}>
          <img src={IEEECoChairs} alt="UBCO IEEE Co-chairs 2026" />
          <span>Me and Chris as co-chairs (2025-27)!!</span>
        </div>
      </div>
      <p>
        <small>
          one day in the beginning of my first year of uni i walked into the
          makerspace and said excuse me do you guys have breadboard stuff like
          semiconductor components? they said uhhh no but you can try the I E E
          E and i was like what is the i e e e and they said just go upstairs
          and then i went upstairs and the president at the time he was sitting
          in the lab and i said is this the I EE E E and he said yes and i was
          like wow its amazing.... how can i join
        </small>
      </p>
      <h2> at the UBCO IEEE we... </h2>
      <div style={{ paddingLeft: '22px' }}>
        <li>
          <strong>
            Stock and Maintain an Electronics Lab for all students
          </strong>
          <p>
            there, students can buy various electronics components as well as
            use lab equipment relating to circuit prototyping, breadboard play,
            arduino programming, soldering, etc
          </p>
        </li>
        <li>
          <strong>Host Professional Development Events</strong>
          <p>
            every year we host the annual Okanagan Innovation and Technology
            Expo (OITE), where students, engineering design teams, engineering
            industry professionals, and IEEE members come together for an
            evening of learning, networking, and celebrating collaboration :)
          </p>
          <p>
            last year our theme was AI in ESG Structures
            <strong>[MORE DETAILS]</strong>. i had the pleasure of leading an
            exciting discussion with a panel of AI professionals on interesting
            AI related questions like <strong>[MORE DETAILS]</strong>
          </p>
        </li>
        <li>
          <strong>Host Technical and Professional Development Events</strong>
          <p>
            this year (2026) i had the pleasure of demonstrating Arduino
            programming/project basics to UBCO students
          </p>
        </li>
      </div>
    </div>
  );
}
