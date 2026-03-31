const variants = {
  brown: 'bg-[#8B6F47]/10 text-[#8B6F47]',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-700',
  black: 'bg-[#0F0F0F] text-white',
  gray: 'bg-gray-100 text-gray-600',
}
export default function Badge({ children, variant = 'brown', className = '' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
