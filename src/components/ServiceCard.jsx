function ServiceCard({ name, description, icon, img, price }) {
  return (
    <article className="rounded-lg bg-white p-6
                        shadow-sm transition-shadow
                        hover:shadow-md">

      <div className="mb-4 text-4xl">
        {icon}
      </div>

      <img src={img} alt={name} className=""/>
      <h3 className="text-xl font-bold text-teal-700">
        {name}
      </h3>

      <p className="mt-3 text-gray-600">
        {description}
      </p>

      <h1 className="text-2xl text-red-800">
        {price} บาท

      </h1>

    </article>
  )
}

export default ServiceCard