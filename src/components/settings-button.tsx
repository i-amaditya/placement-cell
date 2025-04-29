'use client';

import { Settings, Sun, Moon, Monitor, ZoomIn, Link as LinkIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { useSettings } from '@/context/settings-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function SettingsButton() {
  const { setTheme } = useTheme();
  const { textSizeMultiplier, setTextSizeMultiplier, highlightLinks, setHighlightLinks } = useSettings();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
          <span className="sr-only">Open settings</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-4 space-y-4">
        {/* Theme Settings */}
        <div className="space-y-2">
           <Label className="font-semibold">Theme</Label>
           <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  <Sun className="mr-2 h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute mr-2 h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                   <span className="ml-auto">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 h-4 w-4" />
                  <span>Light</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Monitor className="mr-2 h-4 w-4" />
                  <span>System</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>

        {/* Text Size Settings */}
        <div className="space-y-2">
          <Label htmlFor="text-size-slider" className="font-semibold flex items-center">
            <ZoomIn className="mr-2 h-4 w-4" /> Text Size
          </Label>
          <div className="flex items-center space-x-2">
              <Slider
                id="text-size-slider"
                min={0.8}
                max={1.5}
                step={0.1}
                value={[textSizeMultiplier]}
                onValueChange={(value) => setTextSizeMultiplier(value[0])}
                className="w-full"
              />
              <span className="text-xs text-muted-foreground w-10 text-right">
                 {Math.round(textSizeMultiplier * 100)}%
              </span>
          </div>

        </div>

        {/* Highlight Links Settings */}
        <div className="flex items-center justify-between space-x-2">
           <Label htmlFor="highlight-links-switch" className="font-semibold flex items-center">
              <LinkIcon className="mr-2 h-4 w-4" /> Highlight Links
           </Label>
          <Switch
            id="highlight-links-switch"
            checked={highlightLinks}
            onCheckedChange={setHighlightLinks}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
