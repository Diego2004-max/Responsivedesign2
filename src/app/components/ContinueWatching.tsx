export default function PartiesSection() {
  const parties = [
    { title: 'Cadaver', desc: 'Horror marathon!' },
    { title: 'Bladerunner 2049', desc: 'Sci-fi binge' },
    { title: 'Friends', desc: 'We were on a break!' },
  ];

  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-3">Parties</h2>
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {parties.map((p) => (
          <div
            key={p.title}
            className="min-w-[180px] bg-white rounded-2xl shadow-sm p-4"
          >
            <p className="font-semibold">{p.title}</p>
            <p className="text-sm text-gray-500">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
