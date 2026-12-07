const Home = () => {
return (
    <section className="min-h-screen bg-[#f5f1e8] p-10">
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold !text-[#762b3b]">
        Bienvenido a TableUp
        </h1>

        <p className="mt-4 text-gray-600">
        Sistema de gestión de reservas de mesas.
        </p>

        <button className="mt-6 bg-[#762b3b] text-white px-6 py-3 rounded-lg hover:bg-[#5c202e] transition">
        Realizar reserva
        </button>
    </div>
    </section>
);
};

export default Home;