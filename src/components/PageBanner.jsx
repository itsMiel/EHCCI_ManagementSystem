function PageBanner({ image, imageAlt, title, description }) {
  return (
    <div className="relative mt-11 w-full rounded-lg shadow-sm">
      <img
        src={image}
        alt={imageAlt}
        className="block h-30 w-full object-cover object-center sm:h-64 lg:h-80"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/30 to-black/50"/>
        <div className="absolute inset-0 flex items-start justify-start px-4 py-3 text-left sm:px-8 lg:px-12">
          <div className="flex flex-col">
            <h1 className="text-xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl font-manrope">
              {title}
            </h1>
            <p className="mt-1 max-w-xs text-xs font-normal leading-relaxed text-white font-manrope">
              {description}
            </p>
          </div>
        </div>
    </div>
  )
}

export default PageBanner
