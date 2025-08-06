import {features} from "../constans/index"


export default function FeatureSection() {
    return (
        <div id="features" className="relative mt-20 border-b border-neutral-800 min-h-[800px]">
            <div className="text-center">
                <span className="bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-medium px-2 py-1 uppercase ">
                    Feature
                </span>

                <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
                    Easily build 
                    <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
                       {" "} your code
                    </span>
                </h2>                
            </div>

            <div className="flex flex-wrap mt-10 lg:mt-20">
                {
                    features.map((feature, index) => (
                        <div key={index} className="w-full sm:w-1/2 lg:w-1/3">
                            <div className="flex transition-all duration-300 ease-in-out hover:translate-y-2 hover:scale-[1.02] hover:bg-neutral-800 p-4 rounded-xl group">
                                <div className="flex items-center justify-center mx-6 h-10 p-2 bg-neutral-900 text-orange-700 rounded-full transition-colors duration-300 group-hover:bg-orange-700 group-hover:text-white">
                                    {feature.icon}
                                </div>
                                {/* Heading text */}
                                <div>
                                    <h5 className="mt-1 mb-6 text-xl font-semibold text-white group-hover:text-orange-400"> {feature.text} </h5>
                                    <p className="text-md p-2 mb-20 text-neutral-500 group-hover:text-neutral-300"> 
                                        {feature.description} 
                                    </p>
                                </div>
                            </div>
                            
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
