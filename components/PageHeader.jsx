export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="relative px-5 pb-16 pt-36 sm:px-8 lg:px-12 mesh-bg">
      <div className="absolute inset-0 opacity-20 grid-bg" />
      <div className="relative mx-auto max-w-7xl">
        {eyebrow && <span className="rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-bold text-teal-200">{eyebrow}</span>}
        <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{description}</p>
      </div>
    </section>
  )
}
