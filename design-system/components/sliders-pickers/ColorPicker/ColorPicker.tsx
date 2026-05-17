import React, { useState } from 'react';
import {
  ColorPicker as AriaColorPicker,
  ColorSlider as AriaColorSlider,
  ColorSwatch as AriaColorSwatch,
  ColorSwatchPicker as AriaColorSwatchPicker,
  ColorSwatchPickerItem as AriaColorSwatchPickerItem,
  Button,
  type Color,
  ColorArea,
  ColorField,
  type ColorPickerProps,
  type ColorSliderProps,
  type ColorSpace,
  ColorThumb,
  Dialog,
  DialogTrigger,
  getColorChannels,
  Input,
  Label,
  Popover,
  parseColor,
  SliderOutput,
  SliderTrack,
} from 'react-aria-components';

type PickerLayout = 'default' | 'channels';

export interface X1ColorPickerProps
  extends Omit<ColorPickerProps, 'onChange' | 'children' | 'value' | 'defaultValue'> {
  label?: string;
  value?: string; // Controlled value
  defaultValue?: string; // Uncontrolled initial value
  onColorChange?: (color: string) => void;
  layout?: PickerLayout;
  swatches?: string[]; // prop for custom swatches
}

export function ColorPicker({
  label,
  value,
  defaultValue,
  onColorChange,
  layout = 'default',
  swatches,
  ...props
}: X1ColorPickerProps) {
  const [space, setSpace] = useState<ColorSpace>('rgb');

  const colorValue = React.useMemo(() => {
    try {
      return value ? parseColor(value) : undefined;
    } catch {
      return undefined;
    }
  }, [value]);

  const defaultColorValue = React.useMemo(() => {
    try {
      return defaultValue ? parseColor(defaultValue) : undefined;
    } catch {
      return undefined;
    }
  }, [defaultValue]);

  const handleChange = (color: Color) => {
    if (onColorChange) {
      // preserve alpha channel in the output string
      onColorChange(color.toString('css'));
    }
  };

  return (
    <AriaColorPicker
      {...props}
      value={colorValue}
      defaultValue={defaultColorValue}
      onChange={handleChange}
    >
      {({ color }) => (
        <DialogTrigger>
          <div className="flex flex-col gap-1.5 font-sans">
            {label && (
              <Label className="text-sm font-medium text-soft dark:text-dim">{label}</Label>
            )}
            <Button className="flex items-center gap-3 p-2 bg-card dark:bg-default border border-dim dark:border-soft rounded-lg shadow-xs hover:border-dim focus:outline-hidden focus:ring-2 focus:ring-info-200 transition-all cursor-default">
              <AriaColorSwatch
                className="w-6 h-6 rounded-full border border-dim shrink-0"
                style={({ color }) => ({
                  background: `linear-gradient(${color.toString('css')}, ${color.toString('css')}), 
                                 repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 10px 10px`,
                })}
              />
              <span className="text-sm text-subtledark:text-dim font-mono uppercase truncate tabular-nums">
                {color?.toString('hex')}
              </span>
            </Button>
          </div>

          <Popover
            placement="bottom start"
            className="z-50 p-4 bg-card dark:bg-default border border--input dark:border-default rounded-xl shadow-2xl outline-hidden"
            style={{
              width: 'var(--trigger-width)',
              minWidth: '275px',
            }}
          >
            <Dialog className="flex flex-col gap-4 outline-hidden min-w-[240px]">
              {layout === 'default' && (
                <>
                  <ColorArea
                    colorSpace="hsb"
                    xChannel="saturation"
                    yChannel="brightness"
                    className="w-full h-40 rounded-lg border border-dim relative overflow-hidden"
                    style={({ defaultStyle }) => defaultStyle}
                  >
                    <ColorThumb
                      style={{ borderRadius: '50%' }}
                      className="z-10 w-5 h-5 border-2 border-card bg-transparent rounded-full shadow-md outline-hidden focus-visible:ring-2 ring-inverse"
                    />
                  </ColorArea>
                  <InternalSlider channel="hue" colorSpace="hsb" label="Hue" />
                </>
              )}

              {layout === 'channels' && (
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-dim uppercase tracking-widest">
                      Channels
                    </span>
                    <select
                      value={space}
                      onChange={(e) => setSpace(e.target.value as ColorSpace)}
                      className="text-[10px] font-bold bg-muted dark:bg-default rounded px-1.5 py-0.5 outline-none border-none"
                    >
                      <option value="rgb">RGB</option>
                      <option value="hsb">HSB</option>
                      <option value="hsl">HSL</option>
                    </select>
                  </div>
                  {getColorChannels(space).map((channel) => (
                    <InternalSlider
                      key={channel}
                      colorSpace={space}
                      channel={channel}
                      label={channel}
                    />
                  ))}
                </div>
              )}

              {swatches && swatches.length > 0 && (
                <div className="flex flex-col gap-2">
                  <Label className="text-[10px] font-bold text-subtle uppercase">Swatches</Label>
                  <AriaColorSwatchPicker className="flex flex-wrap gap-2">
                    {swatches.map((c) => (
                      <AriaColorSwatchPickerItem
                        key={c}
                        color={c}
                        className="rounded-md outline-hidden focus-visible:ring-2 ring-info-500 ring-offset-2 transition-transform active:scale-90"
                      >
                        <AriaColorSwatch className="w-6 h-6 rounded-md border border-dim" />
                      </AriaColorSwatchPickerItem>
                    ))}
                  </AriaColorSwatchPicker>
                </div>
              )}

              <div className="pt-3 border-t border-muted dark:border-default flex flex-col gap-3">
                <InternalSlider channel="alpha" label="Opacity" />

                <ColorField className="flex flex-col gap-1">
                  <Label className="text-[10px] font-bold text-subtle uppercase">Hex</Label>
                  <Input className="w-full px-2 py-1.5 text-xs font-mono bg-accentdark:bg-default border border--input dark:border-soft rounded focus:ring-1 ring-info-500 outline-none" />
                </ColorField>
              </div>
            </Dialog>
          </Popover>
        </DialogTrigger>
      )}
    </AriaColorPicker>
  );
}

interface InternalSliderProps extends ColorSliderProps {
  label: string;
}

function InternalSlider({ label, channel, ...props }: InternalSliderProps) {
  return (
    <AriaColorSlider {...props} channel={channel} className="w-full flex flex-col gap-1">
      <div className="flex justify-between text-[10px] font-bold text-subtle uppercase tracking-tighter">
        <Label>{label}</Label>
        <SliderOutput className="font-mono tabular-nums" />
      </div>
      <SliderTrack
        className="h-3 w-full rounded-full border border-dim relative shadow-xs"
        style={({ defaultStyle }) => ({
          ...defaultStyle,
          background: `${defaultStyle.background}, 
                         repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 12px 12px`,
        })}
      >
        <ColorThumb className="top-1/2 w-4 h-4 border-2 border-card bg-transparent rounded-full shadow-sm outline-hidden focus-visible:ring-2 ring-info-500" />
      </SliderTrack>
    </AriaColorSlider>
  );
}
