export default function ProgressBar({ value = 0, color = '#8B6F47', height = 8, showLabel = false }) {
  return (
    <div>
      <div className="rounded-full overflow-hidden" style={{ background:'#F0EBE3', height }}>
        <div className="h-full rounded-full transition-all duration-500" style={{ width:`${Math.min(100,value)}%`, background:color }}/>
      </div>
      {showLabel && <p className="text-xs text-gray-500 mt-1">{value}% concluído</p>}
    </div>
  )
}
