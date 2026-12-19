import React from 'react';
import styled from 'styled-components';
import dogPic from 'assets/tomipics/cutefortis.jpg'; // or any project photo!
import LTSpice from 'assets/tomipics/guitartuner/guitartunerLTSPICE.png';
import stage2 from 'assets/tomipics/guitartuner/stage2.jpg';
import stage2spice from 'assets/tomipics/guitartuner/stage2spice.jpg';
import stage2inout from 'assets/tomipics/guitartuner/stage2spice2.jpg';
import beautifulwave from 'assets/tomipics/guitartuner/beautifulwave.png';
import stage2IRLoutput from 'assets/tomipics/guitartuner/stage2IRLoutput.jpg';
import folder from 'assets/windowsIcons/318(48x48).png';
import LinkedIn from 'assets/windowsIcons/LinkedIn.png';
import logo from 'assets/github-logo.png';

export default function C_abtme({ onClose, onOpenApp }) {
  return (
    <Div>
      <h1>i am designing a guitar tuner that only tunes G (98Hz)</h1>
      <p>
        but why would i design such a useless guitar tuner that it only tunes to
        one note and uses 2 LEDs to do it?!?! because its a lot of fun and its
        about the journey not the destination ( ⸝⸝´ ᵕ `⸝⸝) plus once this one
        cell is done expanding it will be easier OK let me share my journey with
        you!
      </p>
      <p>
        i am actively working on this project, and everytime i make progress on
        it i recognize the mistakes i made last time! ill be continually
        updating this page as i go, like a blog.
      </p>
      <p>
        <strong>Last Update: </strong>Dec 19th 2026
      </p>
      <h2>LTSpice Model!</h2>
      <div className="image-card" style={{ marginBottom: '14px' }}>
        <img src={LTSpice} alt="LTSpice design!!!" />
        <span>
          I left off tuning stage 3. I made a physical prototype for Stages 1
          and 2 so far!{' '}
        </span>
      </div>
      <h3>Notes on the model...</h3>
      <div style={{ paddingLeft: '22px' }}>
        <li style={{ marginBottom: '6px' }}>
          I have yet to model the low-pass second half of the Stage 3 filter yet
          (i wanna do it after physically prototyping and validating Stage 2 +
          the HPF design). But Vs will grow an additional branch that mirrors
          the one shown, but with a LPF stage (fc @ like 105Hz) instead of HPF
          (target fc currently @ 90Hz).
        </li>
      </div>
      <ul
        style={{
          paddingLeft: '22px',
          marginBottom: '14px',
          fontSize: '14px',
        }}
      >
        <h3>Stage 1: Voltage Divider 😭</h3>
        <p>
          maybe a little underwhelming, but there are different devices needing
          different input voltages
          <div style={{ paddingLeft: '22px' }}>
            <li>
              KY-038 Microphone Module: <strong>Vin = 3.3V</strong>
            </li>
            <li>
              Op-amps: <strong>Vsource = 9V</strong>
            </li>
            <li>
              Also op-amps: <strong>Vref ≈ 4.5V</strong> (centering the
              swing...)
            </li>
            <ul style={{ paddingLeft: '22px' }}>
              <li>im using a 9V rectangle battery</li>
            </ul>
          </div>
          at least I got a voltage follower going for stability! makes it
          slightly more exciting! Lol
        </p>
        <h3>Stage 2 - Receiving & Amplifying Microphone Input</h3>

        <div className="side-by-side">
          <div className="topleft">
            <div
              className="image-card"
              style={{ marginBottom: '14px', width: '300px' }}
            >
              <img src={stage2} alt="Microphone Input" />
              <span>
                <strong>STAGE TWO PHYSICAL HARDWARE ASSEMBLY</strong> (consider
                the electret mic capsule as de-soldered from the board. i just
                feel sad to desolder the electret T_T id do it for the PCB not
                the breadboard)
              </span>
            </div>
          </div>

          <div className="topright">
            <div
              className="image-card"
              style={{
                margin: '0 auto 14px',
                width: '450px',
                maxWidth: '100%',
              }}
            >
              <img src={beautifulwave} alt="oscilliscope pic" />
              <span>
                <strong>MIC INPUT SIGNAL SAMPLING</strong> i was playing a 400Hz
                hum youtube video from my phone into the mic and this is what
                the oscilliscope read. Notice the voltage swings ~ 300mVpp.
                That's my input signal voltage.
              </span>
            </div>
          </div>
        </div>
        <div
          className="image-card"
          style={{
            margin: '0 auto 14px',
            width: '600px',
            maxWidth: '100%',
          }}
        >
          <img
            src={stage2spice}
            alt="spice input signal modeled after oscilliscope"
          />
          <span>
            <strong>SAME INPUT SIGNAL, SIMULATED</strong> notice the same
            300mVpp is being simulated here (probed at Vmic)
          </span>
        </div>
        <p>
          next i validate my circuit by comparing my measured output to my
          simulated output
        </p>
        <div
          className="image-card"
          style={{
            margin: '0 auto 14px',
            width: '600px',
            maxWidth: '100%',
          }}
        >
          <img
            src={stage2inout}
            alt="spice input signal modeled after oscilliscope"
          />
          <span>
            <strong>green = in, blue = out </strong>the same 300mVpp is being
            simulated here (probed at Vmic)
          </span>
        </div>
      </ul>
      <p>now take a look at my oscilliscope reading for the output!!!! </p>
      <div
        className="image-card"
        style={{
          margin: '0 auto 14px',
          width: '600px',
          maxWidth: '100%',
        }}
      >
        <img src={stage2IRLoutput} alt="prototype output signal" />
        <span>
          <strong>centered at ~ 4.5V, swinging ~1.38Vpk/2.76Vpp </strong> yayyy
          i have validated the expected output behaviour of the circuit
        </span>
      </div>
      <h3>Stage 3 - 'Bandpass' Filtering and LED Output </h3>
      <p>coming soon... </p>
      <div></div>
      <h2>PCB Prototype</h2>
      <p>
        since ill be flying back home for winter break (no more lab equipment
        access (╥﹏╥) ) im hoping to start designing the PCB (Altium)!
      </p>
    </Div>
  );
}
const Div = styled.div`
  .com__content__right__card__content {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    padding: 15px 15px 0;
  }
  .com__content__right__card__item {
    display: flex;
    align-items: center;
    width: 220px;
    margin-bottom: 15px;
    font-size: 18px;
  }
  .com__content__right__card__img {
    width: 45px;
    height: 45px;
    margin-right: 5px;
  }
  .com__content__right__card__text {
    white-space: nowrap;
    &.link {
      color: #0c327d;
    }
  }
  .com__content__right__card__item:hover .com__content__right__card__text.link {
    color: #2b72ff;
    text-decoration: underline;
  }
`;
