// Brobot, copied from the app (brobot: src/components/Robot.tsx) without the parts that act each pose out.
// Colors come from the variables that Phone in brobotKit.tsx sets.

import type { CSSProperties } from "react";

export type Pose = 'idle' | 'wave' | 'think' | 'cheer' | 'lift' | 'flex' | 'nod' | 'sleepy' | 'drowsy' | 'trophy' | 'streak' | 'oops'

const STEEL = '#D9DEE4'
const EDGE = '#5E6675'
const JOINT = '#474354'
const JOINT_EDGE = '#24212E'
const SCREEN = '#1B1A23'
/** His color, darkened for outlines, so they follow whichever one's picked in Settings. */
const DEEP = 'color-mix(in srgb, var(--accent) 38%, #140e2a)'
const casing = { fill: STEEL, stroke: EDGE, strokeWidth: 1.3, strokeLinejoin: 'round' } as const
const painted = { fill: 'var(--accent)', stroke: DEEP, strokeWidth: 1.3, strokeLinejoin: 'round' } as const
const joint = { fill: JOINT, stroke: JOINT_EDGE, strokeWidth: 1.2, strokeLinejoin: 'round' } as const

/** Elbow x and y, hand x and y. The shoulders stay put. */
export type Arm = [number, number, number, number]
export type Arms = { l: Arm; r: Arm; front?: 'l' | 'r' | 'both' }
const DOWN: { l: Arm; r: Arm } = { l: [-5, 59, -4, 73], r: [53, 59, 52, 73] }
const ON_HIP: Arm = [-9, 58, 6, 69]
/** `front` arms are drawn over his head. */
const ARMS: Record<Pose, Arms> = {
  idle: DOWN,
  drowsy: DOWN,
  wave: { l: DOWN.l, r: [58, 52, 62, 34] },
  think: { l: ON_HIP, r: [53, 61, 33, 43], front: 'r' },
  cheer: { l: [-10, 34, -8, 11], r: [58, 34, 56, 11] },
  lift: { l: [-9, 33, -6, 8], r: [57, 33, 54, 8], front: 'both' },
  flex: { l: [-16, 47, -15, 28], r: [64, 47, 63, 28] },
  nod: { l: ON_HIP, r: [57, 58, 58, 40] },
  sleepy: { l: [-2, 61, 15, 62], r: [50, 61, 33, 62], front: 'both' },
  trophy: { l: ON_HIP, r: [58, 52, 61, 34] },
  streak: { l: ON_HIP, r: [58, 52, 61, 34] },
  oops: { l: [-9, 51, 4, 35], r: [57, 51, 44, 35], front: 'both' },
}
const SHOULDER = { l: [4, 47], r: [44, 47] }

const line = { stroke: 'var(--accent)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Eyes({ pose }: { pose: Pose }) {
  if (pose === 'cheer' || pose === 'trophy') return <path d="M15.5 30 Q18 27 20.5 30M27.5 30 Q30 27 32.5 30" {...line} />
  if (pose === 'sleepy') return <path d="M15.3 29 Q18 32 20.7 29M27.3 29 Q30 32 32.7 29" {...line} />
  if (pose === 'lift') return <path d="M15.8 27.3 L20.2 29.5 L15.8 31.7M32.2 27.3 L27.8 29.5 L32.2 31.7" {...line} />
  if (pose === 'flex' || pose === 'nod')
    return (
      <>
        {pose === 'flex' ? <circle cx="18" cy="29.5" r="2.6" fill="var(--accent)" /> : <path d="M15.5 30 Q18 27 20.5 30" {...line} />}
        <path d="M27.5 30 Q30 27 32.5 30" {...line} />
      </>
    )
  if (pose === 'drowsy') return <path d="M15.2 28.8 h5.6 a2.8 2.8 0 0 1 -5.6 0zM27.2 28.8 h5.6 a2.8 2.8 0 0 1 -5.6 0z" fill="var(--accent)" />
  const [dx, dy, r] = pose === 'think' ? [1.6, -1.7, 2.6] : pose === 'oops' ? [0, -0.8, 3.3] : [0, 0, 2.6]
  return (
    <>
      <circle cx={18 + dx} cy={29.5 + dy} r={r} fill="var(--accent)" />
      <circle cx={30 + dx} cy={29.5 + dy} r={r} fill="var(--accent)" />
      {pose === 'oops' && <path d="M18 28.7 v0M30 28.7 v0" stroke={SCREEN} strokeWidth="2.4" strokeLinecap="round" />}
    </>
  )
}

function Mouth({ pose }: { pose: Pose }) {
  if (pose === 'cheer' || pose === 'trophy' || pose === 'wave' || pose === 'streak') return <path d="M19 33 Q24 38.5 29 33 Z" fill="var(--accent)" />
  if (pose === 'oops') return <ellipse cx="24" cy="34.4" rx="1.9" ry="1.7" fill="var(--accent)" />
  const d = { think: 'M21.5 34.7 h4', lift: 'M20.5 34.5 h7', sleepy: 'M22.3 34.6 q1.7 1.2 3.4 0', drowsy: 'M21.5 34.4 q2.5 1.3 5 0', flex: 'M20 34 Q25.5 37 29 33' }[pose as string] ?? 'M19 34 Q24 37 29 34'
  return <path d={d} {...line} strokeWidth="1.8" />
}

/** What he's holding, drawn around his hand at 0, 0. */
function Held({ pose }: { pose: Pose }) {
  if (pose === 'trophy')
    return (
      <g className="r-prop">
        <path d="M-5 -18.5 h-3.2 q0 6 5 6.5M5 -18.5 h3.2 q0 6 -5 6.5" fill="none" stroke="var(--flame)" strokeWidth="1.8" />
        <path d="M-6 -21 H6 V-16 Q6 -10 0 -9 Q-6 -10 -6 -16 Z" fill="var(--flame)" />
        <path d="M-1.3 -10 h2.6 v3 h3 v3 h-8.6 v-3 h3 z" fill="var(--flame)" />
        <path d="M-3 -18.5 v3.5" stroke="var(--flame-core)" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    )
  if (pose === 'streak')
    return (
      <g transform="translate(-17.4 -29.5) scale(1.45)">
        <FlameShape body="var(--flame)" core="var(--flame-core)" />
      </g>
    )
  return null
}

/* Turning points for the motion in robot.css. */
const at = (x: number, y: number): CSSProperties => ({ transformOrigin: `${x}px ${y}px` })
/** The shape as CSS too, so the arm travels when the pose changes. */
const shape = (d: string) => ({ d, style: { d: `path("${d}")` } as CSSProperties })

/** A casing around a limb, from `t0` to `t1` of the way along it. */
function shell([ax, ay]: number[], [bx, by]: number[], t0: number, t1: number, w0: number, w1: number) {
  const long = Math.hypot(bx - ax, by - ay)
  const [ux, uy] = [(bx - ax) / long, (by - ay) / long]
  const p = (t: number, w: number) => `${(ax + (bx - ax) * t - uy * w).toFixed(2)} ${(ay + (by - ay) * t + ux * w).toFixed(2)}`
  return `M${p(t0, w0)} L${p(t1, w1)} L${p(t1, -w1)} L${p(t0, -w0)} Z`
}

function Hand({ thumb }: { thumb: boolean }) {
  if (thumb)
    return (
      <g {...painted} transform="scale(.9)">
        <path d="M-6.5 -2 Q-6.5 -6 -3.5 -8 Q-2.5 -13.5 .5 -13 Q3.5 -12 2 -5 H6 Q8.5 -5 8.5 -2 V4.5 Q8.5 7 6 7 H-3 Q-6.5 7 -6.5 3 Z" />
        <path d="M1.5 -1.2 H8.2M1.5 2.8 H8.2" fill="none" strokeLinecap="round" />
      </g>
    )
  return (
    <>
      <rect x="-5" y="-4.8" width="10" height="9.6" rx="3.4" {...painted} />
      <path d="M-1.7 .6 v3M1.7 .6 v3" stroke={DEEP} strokeWidth="1.2" strokeLinecap="round" />
    </>
  )
}

function ArmPart({ side, arm: [ex, ey, hx, hy], pose }: { side: 'l' | 'r'; arm: Arm; pose: Pose }) {
  const s = SHOULDER[side]
  const [sx, sy] = s
  const e = [ex, ey]
  const h = [hx, hy]
  const dot = (x: number, y: number) => ({ cx: x, cy: y, style: { cx: `${x}px`, cy: `${y}px` } as CSSProperties })
  const bx = sx + (ex - sx) * 0.52
  return (
    <g className={`r-arm r-arm-${side}`} style={at(sx, sy)}>
      <path {...shape(`M${sx} ${sy} L${ex} ${ey}`)} className="r-limb" stroke={JOINT_EDGE} strokeWidth="5.6" />
      {pose === 'flex' && <circle className="r-bicep" cx={bx} cy={ey - 5.2} r="6" {...painted} style={at(bx, ey)} />}
      <path {...shape(shell(s, e, 0.3, 0.84, 4.6, 4.1))} className="r-limb" {...casing} />
      <circle cx={sx} cy={sy} r="6.2" {...casing} />
      <circle cx={sx} cy={sy} r="2.5" {...joint} />
      <g className="r-fore" style={at(ex, ey)}>
        <path {...shape(`M${ex} ${ey} L${hx} ${hy}`)} className="r-limb" stroke={JOINT_EDGE} strokeWidth="5.6" />
        <path {...shape(shell(e, h, 0.22, 0.72, 3.9, 5.2))} className="r-limb" {...casing} />
        <path {...shape(shell(e, h, 0.5, 0.6, 4.1, 4.3))} className="r-limb" fill="var(--accent)" />
        <circle className="r-limb" r="3.5" {...joint} {...dot(ex, ey)} />
        <circle className="r-limb" r="1.2" fill="#AEB6C1" {...dot(ex, ey)} />
        <g className="r-limb" style={{ transform: `translate(${hx}px, ${hy}px)` }}>
          {side === 'r' && <Held pose={pose} />}
          <Hand thumb={pose === 'nod' && side === 'r'} />
        </g>
      </g>
    </g>
  )
}

/** What his chest screen shows. The middle of it is 24, 52. */
function ChestScreen({ pose }: { pose: Pose }) {
  const on = { ...line, strokeWidth: 2.1 } as const
  const solid = 'var(--accent)'
  switch (pose) {
    case 'wave': // HI
      return <path d="M17.5 48 V56M23 48 V56M17.5 52 H23M29.5 48 V56" {...on} strokeWidth="2.4" />
    case 'think':
      return <g fill={solid}><circle cx="17.5" cy="52" r="1.9" /><circle cx="24" cy="52" r="1.9" /><circle cx="30.5" cy="52" r="1.9" /></g>
    case 'cheer':
      return <path d="M24 57.5 C15 51.5 17.5 46 21 46.5 Q23 47 24 49 Q25 47 27 46.5 C30.5 46 33 51.5 24 57.5 Z" fill={solid} />
    case 'lift':
      return <path d="M13.5 52 L16 47.5 L19 56.5 L22 47.5 L25 56.5 L28 47.5 L31 56.5 L34.5 50" {...on} />
    case 'flex':
      return <path d="M19 52 H29M19 48.5 V55.500M29 48.5 V55.500M15.8 50.3 V53.700M32.2 50.3 V53.7" {...on} strokeWidth="2.7" />
    case 'nod':
      return <path d="M18.5 52.3 L22.5 56 L30 48.3" {...on} strokeWidth="2.8" />
    case 'sleepy':
      return <path d="M26.5 46.5 A5.6 5.6 0 1 0 29.8 55 A5.2 5.2 0 0 1 26.5 46.5 Z" fill={solid} />
    case 'drowsy': // running low
      return <><rect x="15.5" y="48" width="15" height="8" rx="2" {...on} strokeWidth="1.7" /><path d="M33 50.8 V53.200M18.8 51 V53" {...on} /></>
    case 'trophy':
      return <path d="M24 46 L25.9 50 L30.2 50.5 L27 53.5 L27.9 57.8 L24 55.6 L20.1 57.8 L21 53.5 L17.8 50.5 L22.1 50 Z" fill="var(--flame)" />
    case 'streak':
      return <g transform="translate(14.4 42) scale(.8)"><FlameShape body="var(--flame)" core="var(--flame-core)" /></g>
    case 'oops':
      return <path d="M24 47.3 V52.300M24 56.5 V56.5" {...on} strokeWidth="2.9" />
    default:
      return <path d="M13.5 52.5 H19 L21.5 48 L25 56.5 L27.5 52.5 H34.5" {...on} strokeWidth="1.9" />
  }
}

function Body({ pose }: { pose: Pose }) {
  return (
    <>
      {[16, 32].map((x) => (
        <g key={x}>
          <path d={`M${x} 73 V86`} stroke={JOINT_EDGE} strokeWidth="6.5" />
          <rect x={x - 4.8} y="76.5" width="9.6" height="7" rx="2.4" {...casing} />
          <path d={`M${x - 6.5} 89 v-2.5 q0 -4 4 -4 h5 q4 0 4 4 v2.5 Z`} {...painted} />
          <path d={`M${x - 6.3} 88.7 h12.6`} stroke="#F4F2FB" strokeWidth="1.8" />
        </g>
      ))}
      <rect x="21.5" y="36" width="5" height="8" {...joint} />
      <rect x="14.5" y="62.5" width="19" height="3.6" rx="1.8" {...joint} />
      <rect x="15.5" y="65.5" width="17" height="3.6" rx="1.8" {...joint} />
      <path d="M12 69 H36 L37 75.5 Q31 79 27 75.5 H21 Q17 79 11 75.5 Z" {...joint} />
      <rect x="5" y="40" width="38" height="24" rx="8" {...casing} />
      <rect x="11" y="45" width="26" height="14" rx="4.5" fill={SCREEN} stroke={DEEP} strokeWidth="1.3" />
      <g className="r-screen"><ChestScreen pose={pose} /></g>
      <path d="M8 60.5 v0M40 60.5 v0" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
    </>
  )
}

/** Overhead, with a hand around each side. */
const Barbell = () => (
  <g className="r-prop">
    <path d="M-20 7.5 H68" stroke="#9AA1AD" strokeWidth="2.8" strokeLinecap="round" />
    <rect x="-18.5" y="-4" width="5.5" height="23" rx="2.3" {...painted} />
    <rect x="61" y="-4" width="5.5" height="23" rx="2.3" {...painted} />
  </g>
)

function Head({ pose }: { pose: Pose }) {
  return (
    <g className="r-head">
      <g className="r-antenna">
        <line x1="24" y1="4" x2="24" y2="10" stroke="#A19DB0" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="4" r="3" fill="var(--tertiary)" />
      </g>
      <g className="r-tails">
        <path d="M40 17 L46 13 L45 20 Z" fill="var(--accent)" />
        <path d="M40 19 L47 22 L42 24 Z" fill="var(--accent)" />
      </g>
      <rect x="8" y="10" width="32" height="30" rx="10" fill={STEEL} />
      <rect x="7" y="15" width="34" height="7" rx="3" fill="var(--accent)" />
      <rect x="11" y="24" width="26" height="13" rx="6" fill={SCREEN} />
      <g className="r-eyes">
        <Eyes pose={pose} />
      </g>
      <Mouth pose={pose} />
      <circle cx="11" cy="32" r="2" fill="var(--tertiary)" opacity=".7" />
      <circle cx="37" cy="32" r="2" fill="var(--tertiary)" opacity=".7" />
    </g>
  )
}

interface RobotProps {
  pose?: Pose
  size?: number
  /** Left out where the words next to him already say it. */
  label?: string
  className?: string
}

/** All of him. `size` is his width. */
export function Robot({ pose = 'idle', size = 96, label, className = '' }: RobotProps) {
  return (
    <svg className={`r r-${pose} relative shrink-0 ${className}`} width={size} height={size * 1.06} viewBox="-23 -9 94 100" overflow="visible" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <RobotArt pose={pose} />
    </svg>
  )
}

/** The drawing alone, for the stickers. */
export function RobotArt({ pose }: { pose: Pose }) {
  const { l, r, front } = ARMS[pose]
  const arm = (side: 'l' | 'r') => <ArmPart key={side} side={side} arm={side === 'l' ? l : r} pose={pose} />
  const over = (side: 'l' | 'r') => front === 'both' || front === side
  return (
    <g className="r-all">
      {pose === 'sleepy' && <rect className="r-pillow" x="1" y="15" width="46" height="28" rx="11" fill="var(--accent-container)" transform="rotate(8 24 30)" />}
      {pose === 'lift' && <Barbell />}
      <Body pose={pose} />
      {!over('l') && arm('l')}
      {!over('r') && arm('r')}
      <Head pose={pose} />
      {pose === 'sleepy' && (
        <>
          <rect x="-1" y="61" width="50" height="29" rx="8" fill="var(--accent-container)" />
          <path d="M-.5 68 H48.5" stroke="var(--accent)" strokeWidth="2.2" />
          <g className="r-zs" {...line} stroke="var(--tertiary)">
            <path d="M44 9 h4.5 l-4.5 5 h4.5" />
            <path d="M51 -1 h6 l-6 6.5 h6" />
          </g>
        </>
      )}
      {over('l') && arm('l')}
      {over('r') && arm('r')}
      {pose === 'oops' && <path className="r-sweat" d="M46 5 q4 5 0 7.5 q-4 -2.5 0 -7.5z" fill="#8FD0FF" />}
    </g>
  )
}

/** Just his face, for the small round-cornered boxes he looks out of. `alive` lets him blink. */
export function RobotFace({ pose = 'idle', size = 40, label = 'Brobot, a smiling robot wearing a sweatband' }: RobotProps) {
  return (
    <svg className={`r r-${pose}`} width={size} height={size} viewBox="0 0 48 48" overflow="visible" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <g className="r-all">
        <Head pose={pose} />
        {pose === 'oops' && <path className="r-sweat" d="M46 5 q4 5 0 7.5 q-4 -2.5 0 -7.5z" fill="#8FD0FF" />}
      </g>
    </svg>
  )
}

const FlameShape = ({ body, core }: { body: string; core: string }) => (
  <>
    <path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" fill={body} />
    <path d="M12 13c.6 1.6 2 2.4 2 4a2 2 0 0 1-4 0c0-1 .5-1.6 1-2 .2.8.6 1 1 1 0-1-.2-2 0-3z" fill={core} />
  </>
)

export function Flame({ size = 18, core = 'var(--flame-core)', body = 'var(--flame)' }: { size?: number; core?: string; body?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <FlameShape body={body} core={core} />
    </svg>
  )
}
