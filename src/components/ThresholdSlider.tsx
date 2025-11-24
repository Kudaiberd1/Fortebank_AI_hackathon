interface ThresholdSliderProps {
  value: number
  onChange: (val: number) => void
}

export const ThresholdSlider = ({ value, onChange }: ThresholdSliderProps) => {
  return (
    <div>
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>ML Threshold</span>
        <span className="font-mono text-base text-white">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 w-full accent-brand.neon"
      />
      <div className="mt-1 flex justify-between text-xs text-slate-500">
        <span>0.0 (aggressive)</span>
        <span>1.0 (lenient)</span>
      </div>
    </div>
  )
}

