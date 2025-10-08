import Sidebar from "./components/Sidebar";
import Circles from "./components/Circles";
import PartyCard from "./components/PartyCard";
import CardGrid from "./components/CardGrid";

export default function Page() {
  const parties = [
    {
      title: "Cadaver",
      subtitle: "Horror marathon!",
      image: "/paisaje1.jpg",
      users: ["/avatar1.jpg", "/avatar2.jpg", "/avatar3.jpg"],
    },
    {
      title: "Bladerunner 2049",
      subtitle: "Sci fi binge",
      image: "/paisaje2.jpg",
      users: ["/avatar2.jpg", "/avatar3.jpg", "/avatar4.jpg"],
    },
    {
      title: "Monsters Inc.",
      subtitle: "Don’t make me grow up",
      image: "/paisaje3.jpg",
      users: ["/avatar3.jpg", "/avatar4.jpg", "/avatar5.jpg"],
    },
    {
      title: "Friends",
      subtitle: "We were on a break!",
      image: "/paisaje4.jpg",
      users: ["/avatar1.jpg", "/avatar4.jpg", "/avatar5.jpeg"],
    },
  ];

  const watching = [
    { name: "Haunting of Hill House", image: "/Haunting_House.jpg" },
    { name: "Ratched", image: "/ratched.jpg" },
    { name: "El Camino", image: "/el_camino.jpg" },
    { name: "Stranger Things", image: "/stranger_things.jpg" },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Contenedor centrado*/}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="hidden md:block">
          <Sidebar />
        </aside>

        {/* Contenido principal */}
        <div className="relative p-6 md:p-10">
          {/* Hero */}
          <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden rounded-2xl mb-10 shadow-lg">
            <img
              src="/the_whitcher.jpg"
              alt="The Witcher"
              className="object-cover w-full h-full brightness-75"
            />
            <div className="absolute bottom-8 left-6 md:bottom-10 md:left-10 text-white">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">The Witcher</h1>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-all">
                Watch
              </button>
            </div>
          </div>

          {/* Parties */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Parties</h2>
            
            <div className="flex flex-wrap gap-4 justify-start">
              {parties.map((party) => (
                <PartyCard
                  key={party.title}
                  title={party.title}
                  subtitle={party.subtitle}
                  image={party.image}
                  users={party.users}
                />
              ))}
            </div>
          </section>

          
          <CardGrid title="Continue watching" items={watching} />
        </div>
      </div>

      
      <Circles />
    </main>
  );
}