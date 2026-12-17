import React, { useState, useRef, useEffect, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';

const LOGO_SIZE = 48;
const LOGO_PADDING = 12;

function PhotoViewer({ onClose, imgUrl, imgTitle = 'Photo.jpg', overlayLogo }) {
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [photoBox, setPhotoBox] = useState(null);
  const [introDone, setIntroDone] = useState(false);

  const viewportRef = useRef(null);
  const imgRef = useRef(null);

  const updatePhotoBox = useCallback(() => {
    const img = imgRef.current;
    if (!img || !img.offsetWidth || !img.offsetHeight) return;
    setPhotoBox({
      left: img.offsetLeft,
      top: img.offsetTop,
      width: img.offsetWidth,
      height: img.offsetHeight,
    });
  }, []);

  useEffect(() => {
    setIntroDone(false);
    setPhotoBox(null);
  }, [imgUrl, overlayLogo]);

  useEffect(() => {
    if (!overlayLogo || !imgUrl) return undefined;

    if (imgRef.current && imgRef.current.complete) {
      updatePhotoBox();
    }

    const viewport = viewportRef.current;
    if (typeof ResizeObserver !== 'undefined' && viewport) {
      const observer = new ResizeObserver(() => {
        updatePhotoBox();
      });
      observer.observe(viewport);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updatePhotoBox);
    return () => window.removeEventListener('resize', updatePhotoBox);
  }, [overlayLogo, imgUrl, updatePhotoBox]);

  // Zoom and rotation controls
  const zoomIn = () => setScale(s => Math.min(s + 0.25, 3));
  const zoomOut = () => setScale(s => Math.max(s - 0.25, 0.5));
  const resetZoom = () => {
    setScale(1);
    setRotation(0);
  };
  const rotateCW = () => setRotation(r => (r + 90) % 360);
  const rotateCCW = () => setRotation(r => (r - 90 + 360) % 360);

  const logoStyle = photoBox
    ? {
        left: `${photoBox.left + LOGO_PADDING}px`,
        top: `${photoBox.top + LOGO_PADDING}px`,
        '--intro-dx': `${photoBox.width / 2 - LOGO_PADDING - LOGO_SIZE / 2}px`,
        '--intro-dy': `${photoBox.height / 2 - LOGO_PADDING - LOGO_SIZE / 2}px`,
      }
    : null;

  return (
    <Container>
      {/* 1. Viewport: displays the single image */}
      <div className="viewer__viewport" ref={viewportRef}>
        {imgUrl ? (
          <>
            <img
              ref={imgRef}
              src={imgUrl}
              alt={imgTitle}
              onLoad={updatePhotoBox}
              className={`viewer__image ${
                overlayLogo && !introDone
                  ? logoStyle
                    ? 'viewer__image--dim-intro'
                    : 'viewer__image--dimmed'
                  : ''
              }`}
              style={{
                transform: `scale(${scale}) rotate(${rotation}deg)`,
              }}
            />
            {overlayLogo && logoStyle && (
              <div
                className={`viewer__logo ${
                  introDone ? 'viewer__logo--idle' : 'viewer__logo--intro'
                }`}
                style={logoStyle}
                onAnimationEnd={() => {
                  if (!introDone) setIntroDone(true);
                }}
              >
                <img
                  src={overlayLogo}
                  alt=""
                  className="viewer__logo-img"
                  draggable={false}
                />
              </div>
            )}
          </>
        ) : (
          <div className="viewer__placeholder">
            <p>🖼️ No photo selected.</p>
            <p>
              Pass an <code>imgUrl</code> prop to display an image!
            </p>
          </div>
        )}
      </div>

      {/* 2. XP Bottom Toolbar */}
      <footer className="viewer__toolbar">
        <button onClick={zoomIn} title="Zoom In">
          🔍 +
        </button>
        <button onClick={zoomOut} title="Zoom Out">
          🔍 -
        </button>
        <button onClick={resetZoom} title="Reset Size">
          1 : 1
        </button>
        <div className="separator" />
        <button onClick={rotateCCW} title="Rotate Left">
          ↶
        </button>
        <button onClick={rotateCW} title="Rotate Right">
          ↷
        </button>
      </footer>
    </Container>
  );
}

const litmusGrowAndTurn = keyframes`
  0% {
    opacity: 0;
    transform: translate(var(--intro-dx), var(--intro-dy)) scale(0.05) rotate(0deg);
    animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  }
  12% {
    opacity: 1;
  }
  52% {
    opacity: 1;
    transform: translate(var(--intro-dx), var(--intro-dy)) scale(3.25) rotate(1720deg);
    animation-timing-function: ease-in-out;
  }
  62% {
    opacity: 1;
    transform: translate(var(--intro-dx), var(--intro-dy)) scale(2.95) rotate(1800deg);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  100% {
    opacity: 1;
    transform: translate(0px, 0px) scale(1) rotate(2160deg);
  }
`;

const litmusIdleTilt = keyframes`
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.61, 1, 0.88, 1);
  }
  25% {
    transform: rotate(-11deg);
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }
  75% {
    transform: rotate(11deg);
    animation-timing-function: cubic-bezier(0.12, 0, 0.39, 0);
  }
  100% {
    transform: rotate(0deg);
  }
`;

const photoIntroDim = keyframes`
  0% {
    opacity: 0.5;
  }
  62% {
    opacity: 0.5;
    animation-timing-function: ease-out;
  }
  100% {
    opacity: 1;
  }
`;

const Container = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f1f1f1;

  .viewer__viewport {
    flex: 1;
    overflow: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #2b2b2b; /* Sleek dark backdrop for photos */
    position: relative;
    padding: 10px;
  }

  .viewer__image {
    max-width: 95%;
    max-height: 95%;
    object-fit: contain;
    transition: transform 0.2s ease-out;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  }

  .viewer__image--dimmed {
    opacity: 0.5;
  }

  .viewer__image--dim-intro {
    animation: ${photoIntroDim} 1.85s forwards;
  }

  .viewer__logo {
    position: absolute;
    width: ${LOGO_SIZE}px;
    height: ${LOGO_SIZE}px;
    pointer-events: none;
    user-select: none;
    z-index: 2;
    transform-origin: center center;
    will-change: transform, opacity;
  }

  .viewer__logo--intro {
    animation: ${litmusGrowAndTurn} 1.85s forwards;
  }

  .viewer__logo--idle {
    animation: ${litmusIdleTilt} 2.6s infinite;
  }

  .viewer__logo-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.28));
  }

  .viewer__placeholder {
    color: #bbb;
    text-align: center;
    font-size: 13px;
    code {
      background: #444;
      padding: 2px 5px;
      border-radius: 3px;
    }
  }

  .viewer__toolbar {
    height: 40px;
    background: linear-gradient(to bottom, #f7f5ef 0%, #ece8d8 100%);
    border-top: 1px solid #d4d0c8;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;

    button {
      padding: 3px 8px;
      font-size: 11px;
      font-family: Tahoma, sans-serif;
      background: #faf8f3;
      border: 1px solid #a09f9a;
      border-radius: 3px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 3px;

      &:hover {
        background: #fff;
        border-color: #0c4ad4;
        box-shadow: inset 0 0 2px rgba(12, 74, 212, 0.4);
      }
      &:active {
        background: #e3decb;
        transform: translate(1px, 1px);
      }
    }

    .separator {
      width: 1px;
      height: 20px;
      background-color: #b0aca3;
      margin: 0 4px;
    }
  }
`;

export default PhotoViewer;
