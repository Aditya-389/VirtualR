import { testimonials } from "../constans";



export default function Testimonials() {
    return (
        <div id="testimonials" className="mt-20 tracking-wide">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20">
                What People are saying
            </h2>

            <div className="flex flex-wrap justify-center ">
                {
                    testimonials.map((testimonial, index) =>(
                        <div key={index} className="w-full sm:w-1/2 lg:w-1/2 px-4 py-2">
                            <div className="bg-neutral-900 rounded-md p-6 text-md border border-neutral-800 font-thin transition-all duration-200 ease-in-out hover:hover:translate-y-[-4px] hover:scale-[1.03] group ">
                                <p>{testimonial.text}</p>

                                <div className="flex mt-8 items-start">
                                    <img className="w-12 h-12 mr-4 rounded-full border border-neutral-300 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105"
                                        src={testimonial.image} alt="" 
                                    />
                                    <div>
                                        <h6 className="mt-3">{testimonial.user}</h6>
                                        <span className="text-sm font-normal italic text-neutral-600">
                                            {testimonial.company}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

