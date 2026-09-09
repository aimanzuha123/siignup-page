import Button from '../Button.jsx';
import EventCardStack from '../EventCardStack.jsx';
import { Sparkle, UsersIcon, Star } from '../icons.jsx';
import { useCountUp } from '../../hooks/useCountUp.js';
import { useParallax } from '../../hooks/useParallax.js';
import './LandingHero.css';

const VIBES = ['Live Music', 'Board Games', 'Hiking', 'Foodie Meetups', 'Dance Nights', 'Startups', 'Standup Comedy'];

export default function LandingHero({ onGetStarted, onLogin }) {
  const eventsCount = useCountUp(2400, { duration: 1400 });
  const membersCount = useCountUp(18, { duration: 1400 });
  const ratingCount = useCountUp(4.9, { duration: 1400, decimals: 1 });
  const parallax = useParallax(18);

  return (
    <div className="screen landing">
      <div
        className="landing__hero"
        ref={parallax.ref}
        onMouseMove={parallax.onMouseMove}
        onMouseLeave={parallax.onMouseLeave}
      >
        <div className="landing__blob landing__blob--1" aria-hidden="true" />
        <div className="landing__blob landing__blob--2" aria-hidden="true" />
        <div className="landing__blob landing__blob--3" aria-hidden="true" />
        <div className="landing__sparkles" aria-hidden="true">
          <Sparkle size={18} className="spark spark--0" />
          <Sparkle size={12} className="spark spark--1" />
          <Star size={14} className="spark spark--2" />
          <Sparkle size={22} className="spark spark--3" />
          <Star size={10} className="spark spark--4" />
        </div>

        <div className="landing__topbar">
          <div className="brand">
            <span className="brand__mark">
              <svg width="20" height="20" viewBox="0 0 64 64" fill="none">
                <path
                  d="M20 52c-3 1-5-1-3-4 5-6 9-12 12-18 1-2 3-1 2 1-3 7-7 14-10 20 0 0-1 1-1 1Z"
                  fill="#fff"
                  fillOpacity="0.75"
                />
                <circle cx="17" cy="50" r="2.4" fill="#fff" fillOpacity="0.75" />
                <path
                  d="M42 8c4.8 10.2 4.8 10.2 15 15-10.2 4.8-10.2 4.8-15 15-4.8-10.2-4.8-10.2-15-15 10.2-4.8 10.2-4.8 15-15Z"
                  fill="#fff"
                />
              </svg>
            </span>
            <span className="brand__name">Extroverts</span>
          </div>
          <button className="landing__navLogin" onClick={onLogin}>
            Log in
          </button>
        </div>

        <div className="landing__heroContent">
          <span className="landing__badge">
            <Sparkle size={13} /> Random people. Real parties.
          </span>
          <h1 className="landing__heading">
            Meet people offline.
            <br />
            Make plans <em>tonight.</em>
          </h1>
          <p className="landing__subtext">
            Discover local events, hobby meetups and spontaneous hangouts
            tailored to your interests — then actually go.
          </p>

          <div className="landing__marquee">
            <div className="landing__marqueeTrack">
              {[...VIBES, ...VIBES].map((v, i) => (
                <span className="vibe-chip" key={`${v}-${i}`}>{v}</span>
              ))}
            </div>
          </div>
        </div>

        <EventCardStack variant="peek" />
      </div>

      <div className="landing__sheet">
        <div className="landing__sheetInner">
          <div className="landing__logoMark" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 64 64" fill="none">
              <path
                d="M20 52c-3 1-5-1-3-4 5-6 9-12 12-18 1-2 3-1 2 1-3 7-7 14-10 20 0 0-1 1-1 1Z"
                fill="#fff"
                fillOpacity="0.75"
              />
              <circle cx="17" cy="50" r="2.4" fill="#fff" fillOpacity="0.75" />
              <path
                d="M42 8c4.8 10.2 4.8 10.2 15 15-10.2 4.8-10.2 4.8-15 15-4.8-10.2-4.8-10.2-15-15 10.2-4.8 10.2-4.8 15-15Z"
                fill="#fff"
              />
            </svg>
          </div>
          <span className="landing__eyebrow">Why people love it</span>

          <blockquote className="landing__quote">
            <p>“Screens are great, beautiful and easy to use. Exactly what I needed to meet people IRL.”</p>
            <footer>
              <span className="landing__quoteAvatar">NG</span>
              <span>
                <strong>Nikita G.</strong>
                <span className="landing__quoteStars"><Star size={11} /> 4.9 rating</span>
              </span>
            </footer>
          </blockquote>

          <div className="landing__stats">
            <div className="landing__stat">
              <strong>{eventsCount >= 1000 ? `${(eventsCount / 1000).toFixed(1)}k+` : Math.round(eventsCount)}</strong>
              <span>events hosted</span>
            </div>
            <div className="landing__stat">
              <strong>{Math.round(membersCount)}k+</strong>
              <span><UsersIcon size={11} /> extroverts</span>
            </div>
            <div className="landing__stat">
              <strong>{ratingCount.toFixed(1)}★</strong>
              <span>rated app</span>
            </div>
          </div>

          <Button size="lg" onClick={onGetStarted}>
            Get Started
          </Button>
          <button className="landing__loginLink" onClick={onLogin}>
            Already have an account? <strong>Log in</strong>
          </button>
        </div>
      </div>
    </div>
  );
}
