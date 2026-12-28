const offers = [
  { off: 40, title: "Clothing", text: "Shirts, suits and shawls for the season.", color: "bg-amber-300" },
  { off: 25, title: "Electronics", text: "Phones, earphones and chargers.", color: "bg-emerald-400" },
  { off: 30, title: "Food", text: "Family meals and weekend deals.", color: "bg-rose-300" },
]

const Home = () => {
  return (
    <div className="min-h-screen bg-indigo-50 text-indigo-950">
      <div className="max-w-5xl mx-auto px-5">
        <nav className="flex justify-between items-center py-4">
          <h1 className="text-2xl font-extrabold">ALYAN</h1>
          <div className="flex gap-6 font-medium">
            <a href="#top" className="hover:underline">Home</a>
            <a href="#offers" className="hover:underline">Offers</a>
          </div>
        </nav>

        <header id="top" className="bg-indigo-950 text-white rounded-3xl p-8">
          <h2 className="text-4xl font-extrabold">Today’s best offers in one place</h2>
          <p className="mt-3">Compare deals on clothing, electronics and food.</p>
          <a href="#offers" className="inline-block mt-5 bg-amber-300 text-indigo-950 px-6 py-2 rounded-full hover:bg-white">
            See offers
          </a>
        </header>

        <section id="offers" className="grid md:grid-cols-3 gap-5 py-6">
          {offers.map((item) => (
            <div key={item.title} className="bg-white rounded-2xl overflow-hidden">
              <div className={`${item.color} p-5 text-3xl font-extrabold`}>{item.off}% off</div>
              <div className="p-5">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-1">{item.text}</p>
              </div>
            </div>
          ))}
        </section>

        <footer className="py-4 text-center text-sm">© 2026 ALYAN</footer>
      </div>
    </div>
  )
}

export default Home

