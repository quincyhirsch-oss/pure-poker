// Faint colored glows at the page edges, fixed behind everything.
export default function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[18%] top-[8%] h-[620px] w-[520px] rounded-full bg-teal/[0.07] blur-[140px] animate-drift" />
      <div className="absolute -right-[16%] top-[30%] h-[640px] w-[540px] rounded-full bg-violet/[0.08] blur-[150px] animate-drift [animation-delay:-6s]" />
      <div className="absolute left-[30%] -bottom-[20%] h-[480px] w-[620px] rounded-full bg-iris/[0.05] blur-[150px] animate-drift [animation-delay:-11s]" />
    </div>
  )
}
