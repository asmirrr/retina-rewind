import { DESIGNS, FINISHES } from '../data.js';

export default function Phone({
  phone,
  scale = 1,
  tilt = '0deg',
  className = '',
  decorative = false,
}) {
  const { look } = phone;
  const design = DESIGNS[look.design];
  const finish = FINISHES[look.finish];

  const finishVars = Object.fromEntries(
    Object.entries(finish).map(([key, value]) => [`--${key}`, value]),
  );

  const style = {
    '--w': `${design.baseW}px`,
    '--h': `${design.baseH}px`,
    '--phone-scale': scale,
    '--tilt': tilt,
    '--radius': `${design.radius}px`,
    '--sx': `${design.sx}px`,
    '--st': `${design.st}px`,
    '--sb': `${design.sb}px`,
    ...finishVars,
  };

  const a11y = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': `${phone.name} illustration` };

  return (
    <span className={`iphone-slot ${className}`.trim()} style={style} {...a11y}>
      <div className={`iphone iphone--${look.design} ${look.ring ? 'iphone--ring' : ''}`.trim()}>
        <div className="iphone__body">
          <div className="iphone__front" />
          <div className="iphone__speaker" />
          <div className="iphone__cam" />

          <div className={`iphone__screen wp-${look.wallpaper}`}>
            {design.notch && <div className="iphone__notch" />}
            <div className="iphone__status">
              <span>9:41</span>
              <span className="iphone__status-icons">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="iphone__art">
              <span className="iphone__art-kicker">{look.screenWord}</span>
              <span
                className={`iphone__art-big ${look.screenBig.length > 2 ? 'is-long' : ''}`}
              >
                {look.screenBig}
              </span>
              <span className="iphone__art-rule" />
            </div>
            <div className="iphone__dock">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>

          {design.homeButton && <div className="iphone__home" />}
        </div>
      </div>
    </span>
  );
}
