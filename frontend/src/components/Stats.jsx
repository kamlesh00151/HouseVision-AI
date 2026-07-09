import { FaHome, FaBrain, FaChartLine, FaBolt } from "react-icons/fa";

function Stats() {

  const stats = [
    {
      icon: <FaHome className="text-4xl text-blue-600" />,
      number: "545+",
      title: "Properties",
    },
    {
      icon: <FaBrain className="text-4xl text-green-600" />,
      number: "95%",
      title: "Prediction Accuracy",
    },
    {
      icon: <FaChartLine className="text-4xl text-purple-600" />,
      number: "Linear",
      title: "Regression Model",
    },
    {
      icon: <FaBolt className="text-4xl text-yellow-500" />,
      number: "<1 sec",
      title: "Prediction Time",
    },
  ];

  return (
    <section className="py-12 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-slate-50 rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300"
            >
              <div className="flex justify-center">
                {item.icon}
              </div>

              <h2 className="text-3xl font-black mt-5">
                {item.number}
              </h2>

              <p className="text-gray-500 mt-2">
                {item.title}
              </p>
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;