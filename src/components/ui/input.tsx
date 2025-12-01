import React from "react"

import { cn } from "@/lib/utils"

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { className?: string }

function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      className={cn(
        "border rounded px-3 py-2 clickable",
        className
      )}
    />
  )
}

export { Input }
