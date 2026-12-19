import React from 'react';
import styled from 'styled-components';
import dogPic from 'assets/tomipics/cutefortis.jpg'; // or any project photo!
import selfie from 'assets/tomipics/me2.png';
import folder from 'assets/windowsIcons/318(48x48).png';
import LinkedIn from 'assets/windowsIcons/LinkedIn.png';
import logo from 'assets/github-logo.png';
import musicfolder from 'assets/windowsIcons/288(32x32).png';

export default function C_abtme({ onClose, onOpenApp }) {
  return (
    <Div>
      <h1>my name is tomi and</h1>
      <div className="side-by-side">
        <div className="topleft">
          <p>
            I am in my final year of Electrical/Computer Engineering (ECE) at
            The University of British Columbia's beautiful Okanagan Campus. I
            grew up in Toronto, and I am the eldest of three. I love playing the
            bass guitar, snowboarding, and fishing.
          </p>
          <p>
            I love engineering! I love being able to bring ideas to life! I
            think engineering pairs well with art for this reason...
          </p>
          <p>
            I have a mixed experience in certain electrical and certain computer
            engineering domains; my experiences have been focused on
          </p>
          <ul
            style={{
              paddingLeft: '22px',
              marginBottom: '14px',
              fontSize: '14px',
            }}
          >
            <li style={{ marginBottom: '6px' }}>
              <strong>Electrical Hardware:</strong> My core toolkit includes
              Altium Designer, Cadence Virtuoso, embedded C/C++, Verilog/FPGA,
              and Python. My favourite Microcontroller rn is Raspberry Pi Pico
              Wh, i also have an ESP-EYE, TI MSP-EXP432P401R, and Arduino Uno.
              <p>
                <small>
                  On my christmas wishlist is a Raspberry Pi, ESP32 Dev board, a
                  flipper zero and a 5v boost converter module
                  <p>
                    <strong>
                      <small>
                        plus lab equipment (oscilliscope, power supply, logic
                        analyser, multimeters, etc)... im so sad i wont have
                        anymore lab equipment access once i graduate ˊᴖˋ
                      </small>
                    </strong>
                  </p>
                </small>
              </p>
            </li>
            <li style={{ marginBottom: '6px' }}>
              <strong>Power Distribution &amp; Project Management:</strong>{' '}
              Electrical power (utility) distribution planning at FortisBC
              (CYMDIST load-flow modeling, SCADA data analysis, project scope
              development, project estimates)
            </li>
            <li style={{ marginBottom: '6px' }}>
              <strong>Integrated Systems &amp; Software:</strong> Fullstack
              project development + Hardware integration
            </li>
            <li>
              <strong>Engineering Management:</strong> UBCO IEEE Student Branch
              Chair (2025-27), Secretary & Event Coordinator (2022-2025)
            </li>
          </ul>
        </div>
        <div className="topright">
          <div className="image-card" style={{ width: '200px' }}>
            <img src={selfie} alt="tomi in montreal" />
            <span>i went to mtl in the summer (.◜ᴗ◝.) </span>
          </div>
          <div className="com__content__right__card__content">
            <a
              href="http://www.linkedin.com/in/tomishittu"
              target="_blank"
              rel="noreferrer"
              className="com__content__right__card__item"
            >
              <img
                className="com__content__right__card__img"
                src={LinkedIn}
                alt="LinkedIn"
              />
              <div className="com__content__right__card__text">LinkedIn</div>
            </a>
            <a
              href="https://github.com/oshittu"
              target="_blank"
              rel="noreferrer"
              className="com__content__right__card__item"
            >
              <img
                className="com__content__right__card__img"
                src={logo}
                alt="control"
              />
              <div className="com__content__right__card__text">Github</div>
            </a>
          </div>
        </div>
      </div>

      <h2>Selected Works and Links</h2>
      <div className="side-by-side">
        <div className="col1">
          <div
            className="com__content__right__card__item"
            style={{ cursor: 'pointer' }}
            onClick={() => onOpenApp && onOpenApp('Resume')}
          >
            <img
              src={folder}
              alt="folder"
              className="com__content__right__card__img"
            />
            <div className="com__content__right__card__img-container">
              <div className="com__content__right__card__text">Resume</div>
            </div>
          </div>
        </div>
        <div className="col2">
          <div
            className="com__content__right__card__item"
            style={{ cursor: 'pointer' }}
            onClick={() => onOpenApp && onOpenApp('GuitarTuner')}
          >
            <img
              src={musicfolder}
              alt="musicfolder"
              className="com__content__right__card__img"
            />
            <div className="com__content__right__card__img-container">
              <div className="com__content__right__card__text">
                Guitar Tuner!
              </div>
            </div>
          </div>
        </div>
        <div className="col3">
          <div
            className="com__content__right__card__item"
            style={{ cursor: 'pointer' }}
            onClick={() => onOpenApp && onOpenApp('OKMR')}
          >
            <img
              src={folder}
              alt="folder"
              className="com__content__right__card__img"
            />
            <div className="com__content__right__card__img-container">
              <div className="com__content__right__card__text">OKMR</div>
            </div>
          </div>
        </div>
      </div>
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
