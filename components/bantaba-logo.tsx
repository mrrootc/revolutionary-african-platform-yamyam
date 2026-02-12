"use client"

import { cn } from "@/lib/utils"

interface BantabaLogoProps {
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  variant?: "full" | "icon"
  theme?: "light" | "dark"
}

export function BantabaLogo({ 
  className, 
  size = "md", 
  variant = "full",
  theme = "light" 
}: BantabaLogoProps) {
  const sizes = {
    sm: { icon: 32, text: "text-lg" },
    md: { icon: 40, text: "text-xl" },
    lg: { icon: 56, text: "text-3xl" },
    xl: { icon: 72, text: "text-4xl" },
  }

  const iconSize = sizes[size].icon
  const textSize = sizes[size].text
  const primaryColor = theme === "light" ? "#E85D04" : "#FB8500"
  const secondaryColor = theme === "light" ? "#2D6A4F" : "#40916C"
  const textColor = theme === "light" ? "#1B1B1B" : "#FFFFFF"

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* Logo Icon - Stylized Tree representing the Bantaba gathering place */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Tree Crown - representing community gathering */}
        <circle cx="32" cy="20" r="16" fill={secondaryColor} />
        <circle cx="22" cy="26" r="10" fill={secondaryColor} />
        <circle cx="42" cy="26" r="10" fill={secondaryColor} />
        
        {/* Food Bowl - integrated into tree */}
        <ellipse cx="32" cy="32" rx="14" ry="6" fill={primaryColor} />
        <path
          d="M18 32 C18 38 25 44 32 44 C39 44 46 38 46 32"
          stroke={primaryColor}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Steam lines - representing hot food */}
        <path
          d="M26 18 Q24 14 26 10"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M32 16 Q30 12 32 8"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M38 18 Q36 14 38 10"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        
        {/* Tree Trunk */}
        <rect x="28" y="44" width="8" height="16" rx="2" fill={secondaryColor} />
        
        {/* Ground/Roots */}
        <ellipse cx="32" cy="58" rx="12" ry="3" fill={secondaryColor} opacity="0.5" />
      </svg>

      {/* Text Logo */}
      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span 
            className={cn("font-extrabold tracking-tight", textSize)}
            style={{ color: textColor }}
          >
            BANTABA
          </span>
          <span 
            className="text-[0.6em] font-medium tracking-widest uppercase"
            style={{ color: primaryColor }}
          >
            Food Delivery
          </span>
        </div>
      )}
    </div>
  )
}
