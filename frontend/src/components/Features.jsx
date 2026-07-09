import {
  FaRobot,
  FaBolt,
  FaChartLine
} from "react-icons/fa";

function Features() {

    const features = [

        {
            icon:<FaRobot className="text-5xl text-blue-600"/>,
            title:"AI Powered",
            desc:"Machine Learning predicts property prices instantly."
        },

        {
            icon:<FaBolt className="text-5xl text-yellow-500"/>,
            title:"Fast Prediction",
            desc:"Get accurate estimates in less than a second."
        },

        {
            icon:<FaChartLine className="text-5xl text-green-600"/>,
            title:"Reliable Model",
            desc:"Built using Linear Regression and trained on real housing data."
        }

    ];

    return(

<section className="py-24 bg-slate-50">

<div className="max-w-7xl mx-auto px-8">

<h2 className="text-5xl font-black text-center">

Why Choose HouseVision AI

</h2>

<p className="text-center mt-5 text-gray-500">

Smart • Fast • Accurate

</p>

<div className="grid md:grid-cols-3 gap-8 mt-16">

{

features.map((item,index)=>(

<div
key={index}
className="bg-white rounded-3xl shadow-xl p-10 hover:-translate-y-3 transition duration-300"
>

{item.icon}

<h3 className="text-2xl font-bold mt-8">

{item.title}

</h3>

<p className="mt-5 text-gray-500">

{item.desc}

</p>

</div>

))

}

</div>

</div>

</section>

    )

}

export default Features;