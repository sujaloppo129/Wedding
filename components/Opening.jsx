'use client'
import { useLayoutEffect } from 'react'
import { mountOpening } from '../lib/opening'
export default function Opening() {
  useLayoutEffect(() => mountOpening(), [])
  return (
    <>
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
        <symbol id="lotus" viewBox="0 0 160 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
            <path d="M0 37H49Q67 37 75 42M160 37H111Q93 37 85 42M80 39Q60 25 80 3Q100 25 80 39ZM80 39Q60 37 58 12Q75 19 80 39Q85 19 102 12Q100 37 80 39ZM80 39Q55 41 45 24Q64 23 80 39Q96 23 115 24Q105 41 80 39Z" />
            <path
              fill="currentColor"
              d="M80 20q-5 7 0 14q5-7 0-14M27 37l4-3 4 3-4 3zM125 37l4-3 4 3-4 3z"
            />
          </g>
        </symbol>
      </svg>
      <button id="skip" hidden className="over-curtain">
        Skip{' '}
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path stroke="currentColor" fill="none" strokeWidth="1.5" d="M1 10h17m-6-6 6 6-6 6" />
        </svg>
      </button>
      <div id="cover" hidden>
        <svg className="fleur" aria-hidden="true">
          <use href="#lotus" />
        </svg>

        <div className="label">The wedding of</div>
        <h1 className="names">
          Aarav <i>&amp;</i> Kiara
        </h1>
        <div className="date">14 February 2027</div>
        <button id="open" aria-label="Tap to open the wedding invitation">
          <span id="letter" aria-hidden="true">
            <span className="shell"></span>
            <span className="hinge inside">
              <span className="liner">
                <svg viewBox="0 0 800 462.5" focusable="false">
                  <defs>
                    <pattern id="brocade" width="64" height="64" patternUnits="userSpaceOnUse">
                      <g fill="none" stroke="#eacc87" strokeWidth="1.3">
                        <path d="M32 0Q32 14 48 16T64 32Q50 32 48 48T32 64Q32 50 16 48T0 32Q14 32 16 16T32 0Z" />
                        <path d="M32 44Q19 36 32 20Q45 36 32 44ZM32 44Q16 42 17 28Q30 31 32 44Q48 42 47 28Q34 31 32 44Z" />
                      </g>
                      <circle cx="0" cy="0" r="4" fill="#edc57e" />
                    </pattern>
                    <linearGradient id="trim">
                      <stop stopColor="#c99754" />
                      <stop offset=".44" stopColor="#ffe8ae" />
                      <stop offset="1" stopColor="#c99754" />
                    </linearGradient>
                  </defs>
                  <path fill="url(#brocade)" opacity=".37" d="M0 0H800V463H0z" />
                  <path
                    fill="none"
                    stroke="url(#trim)"
                    strokeWidth="4"
                    d="M8 0L56 47 400 318 744 47 792 0M26 0L68 42 400 303 732 42 774 0"
                  />
                  <path stroke="#c6a46c" strokeWidth="3" d="M0 2H800" />
                </svg>
              </span>
            </span>
            <span className="paper">
              <svg viewBox="0 0 160 48">
                <use href="#lotus" />
              </svg>
              <span className="script">
                Aarav <i>&amp;</i> Kiara
              </span>
              <span className="day">14 February 2027</span>
              <span className="city">Ahmedabad</span>
            </span>
            <span className="throat"></span>
            <span className="pocket">
              <img id="base" src="/assets/envelope.webp" width="1600" height="925" alt="" />
            </span>
            <span className="shade"></span>
            <span className="hinge front">
              <span className="face">
                <span className="wax">
                  <span className="glint"></span>
                </span>
              </span>
            </span>
            <span className="rest"></span>
          </span>
          <span className="label">Tap to open</span>
        </button>
        {[12, 25, 84, 94, 20, 77].map((left, i) => (
          <span
            key={left}
            aria-hidden="true"
            className="petal"
            style={{ left: left + '%', animationDelay: -i * 0.56 + 's' }}
          />
        ))}
      </div>
      <canvas id="curtain" hidden aria-hidden="true"></canvas>
      <div id="silkFallback" hidden aria-hidden="true">
        <i></i>
        <i></i>
      </div>
    </>
  )
}
