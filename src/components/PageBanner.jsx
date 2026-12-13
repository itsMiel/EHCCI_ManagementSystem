function PageBanner({ image, imageAlt, title, description }) {
  return (
    <div className="relative mt-12 w-full rounded-lg shadow-sm">
      <img
        src={image}
        alt={imageAlt}
        className="block h-30 w-full object-cover object-center opacity-70 sm:h-64 lg:h-80"
      />

      <div className="absolute inset-0 flex items-center justify-start px-4 text-left sm:px-8 lg:px-12">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-slate-700 sm:text-3xl lg:text-4xl font-manrope">
            {title}
          </h1>
          <p className="mt-1 max-w-xs text-xs font-normal text-slate-500 font-inter">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PageBanner
