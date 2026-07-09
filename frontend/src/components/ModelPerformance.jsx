import { FaBullseye, FaCalculator, FaBrain, FaChartBar } from "react-icons/fa";

function ModelPerformance() {
  const metrics = [
    {
      title: "R² Score",
      value: "0.65",
      color: "text-blue-600",
      icon: <FaBullseye className="text-5xl" />,
    },
    {
      title: "MAE",
      value: "₹970K",
      color: "text-green-600",
      icon: <FaCalculator className="text-5xl" />,
    },
    {
      title: "RMSE",
      value: "₹1.32M",
      color: "text-purple-600",
      icon: <FaChartBar className="text-5xl" />,
    },
    {
      title: "Algorithm",
      value: "Linear Regression",
      color: "text-orange-600",
      icon: <FaBrain className="text-5xl" />,
    },
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-black text-center">
          Model Performance
        </h2>

        <p className="text-center text-gray-500 mt-4">
          Evaluation metrics from the trained machine learning model
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-16">

          {metrics.map((metric, index) => (

            <div
              key={index}
              className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className={metric.color}>
                {metric.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {metric.title}
              </h3>

              <p className={`mt-4 text-3xl font-black ${metric.color}`}>
                {metric.value}
              </p>
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default ModelPerformance;