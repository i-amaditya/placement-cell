"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    value={value} // Pass value prop directly
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
      {/* Handle range display based on value array length */}
      {value && value.length === 1 ? (
          <SliderPrimitive.Range className="absolute h-full bg-primary" style={{ right: `${100 - (value[0] - (props.min ?? 0)) / ((props.max ?? 100) - (props.min ?? 0)) * 100}%`}} />
        ) : value && value.length > 1 ? (
           <SliderPrimitive.Range className="absolute h-full bg-primary" style={{ left: `${((value[0] - (props.min ?? 0)) / ((props.max ?? 100) - (props.min ?? 0))) * 100}%`, right: `${100 - ((value[value.length - 1] - (props.min ?? 0)) / ((props.max ?? 100) - (props.min ?? 0))) * 100}%`}}/>
        ) : (
           <SliderPrimitive.Range className="absolute h-full bg-primary" />
        )
      }

    </SliderPrimitive.Track>
    {/* Render thumbs based on value array */}
    {value?.map((_, i) => (
       <SliderPrimitive.Thumb
         key={i}
         className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
       />
    ))}
     {/* Ensure at least one thumb is rendered if value is not provided or empty */}
     {!value || value.length === 0 && (
       <SliderPrimitive.Thumb
         className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
       />
     )}
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
