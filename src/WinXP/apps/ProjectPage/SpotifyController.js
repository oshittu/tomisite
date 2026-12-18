import React from 'react';
import styled from 'styled-components';
import SpotifyControllerDemo from 'assets/tomipics/gifs/SpotifyControllerDemo.gif';

export default function C_abtme({ onClose, onOpenApp }) {
  return (
    <Div>
      <h1>i made a remote controller for spotify output devices</h1>
      <div
        className="image-card"
        style={{
          margin: '0 auto 14px',
          width: '400px',
          maxWidth: '100%',
        }}
      >
        <img
          src={SpotifyControllerDemo}
          alt="spotify controller project demo"
        />
        <span>sorry for the album choices</span>
      </div>
      <a
        href="https://github.com/oshittu/spotify-controller"
        target="_blank"
        rel="noreferrer"
      >
        <p>Check out the codebase for now!!! i built it up from scratch</p>
      </a>
      <p>Details on the Project that i will add soon</p>
      <div style={{ paddingLeft: '22px' }}>
        <li style={{ marginBottom: '6px' }}>
          Motivation (i wanted to have a sensor in my room automatically switch
          spotify playback to the alexa in my room upon entry)
        </li>
        <li>description of codebase structure</li>
        <li>physical assembly structure & process</li>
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
