export default function PandaLogo({ size = 'md' }) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${sizeClasses[size]} text-panda-dark`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Panda body */}
      <ellipse cx="50" cy="55" rx="30" ry="32" fill="white" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Panda head */}
      <circle cx="50" cy="35" r="25" fill="white" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Left ear */}
      <circle cx="32" cy="15" r="8" fill="currentColor" />
      
      {/* Right ear */}
      <circle cx="68" cy="15" r="8" fill="currentColor" />
      
      {/* Left eye background */}
      <circle cx="42" cy="30" r="7" fill="currentColor" />
      
      {/* Right eye background */}
      <circle cx="58" cy="30" r="7" fill="currentColor" />
      
      {/* Left eye shine */}
      <circle cx="42" cy="30" r="4" fill="white" />
      
      {/* Right eye shine */}
      <circle cx="58" cy="30" r="4" fill="white" />
      
      {/* Nose */}
      <circle cx="50" cy="38" r="3" fill="currentColor" />
      
      {/* Mouth */}
      <path d="M 50 38 Q 47 42 44 41" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50 38 Q 53 42 56 41" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Left arm */}
      <ellipse cx="30" cy="55" rx="6" ry="15" fill="currentColor" />
      
      {/* Right arm */}
      <ellipse cx="70" cy="55" rx="6" ry="15" fill="currentColor" />
      
      {/* Bamboo stick */}
      <g transform="translate(65, 25) rotate(-30)">
        <rect x="0" y="0" width="8" height="25" rx="4" fill="#2d9f3f" stroke="currentColor" strokeWidth="1" />
        <circle cx="4" cy="5" r="2.5" fill="#fff" opacity="0.3" />
        <circle cx="4" cy="12" r="2.5" fill="#fff" opacity="0.3" />
        <circle cx="4" cy="19" r="2.5" fill="#fff" opacity="0.3" />
      </g>
    </svg>
  )
}
