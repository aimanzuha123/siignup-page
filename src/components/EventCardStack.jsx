import { Star, UsersIcon, Flame } from './icons.jsx';
import { useTilt } from '../hooks/useTilt.js';
import './EventCardStack.css';

const AVATAR_COLORS = ['#FDBA74', '#F472B6', '#C4B5FD', '#5EEAD4'];

function Avatars({ count = 3 }) {
  return (
    <div className="ecs-avatars">
      {AVATAR_COLORS.slice(0, count).map((c, i) => (
        <span key={c} className="ecs-avatar" style={{ background: c, zIndex: count - i }} />
      ))}
    </div>
  );
}

/**
 * variant="stack" — full fanned 3-card stack for wide viewports.
 * variant="peek"  — a single card, used tucked at the hero/sheet seam on mobile.
 */
export default function EventCardStack({ variant = 'stack' }) {
  const tilt = useTilt(7);

  if (variant === 'peek') {
    return (
      <div className="ecs-peek">
        <div className="ecs-card ecs-card--peek">
          <div className="ecs-card__swatch ecs-card__swatch--sunset" />
          <div className="ecs-card__body">
            <div className="ecs-card__row">
              <span className="ecs-card__title">Rooftop Sundowner</span>
              <span className="ecs-card__badge"><Flame size={11} /> Trending</span>
            </div>
            <span className="ecs-card__meta">Tonight · 8:00 PM</span>
            <div className="ecs-card__footer">
              <Avatars count={3} />
              <span className="ecs-card__going">+12 going</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="ecs-stack"
      aria-hidden="true"
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      <div className="ecs-card ecs-card--back">
        <div className="ecs-card__swatch ecs-card__swatch--mint" />
        <div className="ecs-card__body">
          <span className="ecs-card__title">Open Mic Night</span>
          <span className="ecs-card__meta">Sun · 7:30 PM</span>
        </div>
      </div>

      <div className="ecs-card ecs-card--mid">
        <div className="ecs-card__swatch ecs-card__swatch--dusk" />
        <div className="ecs-card__body">
          <span className="ecs-card__title">Board Game Night</span>
          <span className="ecs-card__meta">Fri · 6:00 PM</span>
          <div className="ecs-card__footer">
            <Avatars count={3} />
            <span className="ecs-card__going">+6 going</span>
          </div>
        </div>
      </div>

      <div className="ecs-card ecs-card--front">
        <span className="ecs-rating">
          <Star size={12} /> 4.9
        </span>
        <div className="ecs-card__swatch ecs-card__swatch--sunset" />
        <div className="ecs-card__body">
          <div className="ecs-card__row">
            <span className="ecs-card__title">Rooftop Sundowner</span>
            <span className="ecs-card__badge"><Flame size={11} /> Trending</span>
          </div>
          <span className="ecs-card__meta">Tonight · 8:00 PM</span>
          <div className="ecs-card__footer">
            <Avatars count={4} />
            <span className="ecs-card__going">+12 going</span>
          </div>
        </div>
      </div>

      <span className="ecs-pill">
        <UsersIcon size={13} /> 18k+ members already hanging out
      </span>
    </div>
  );
}
