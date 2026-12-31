export default function SectionBefore(){
    return(
        <section className="h-dvh w-full flex items-center justify-center relative">
            <div className="h-dvh w-full fixed top-0 left-0">
                <div className='h-full w-px bg-neutral-400/25 absolute left-5 top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute right-5 top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute left-[25%] top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute left-[35%] top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute right-[25%] top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute right-[35%] top-0'>

                </div>
                <div className='h-px w-full bg-neutral-400/25 absolute left-0 top-15'>

                </div>
                <div className='h-px w-full bg-neutral-400/25 absolute left-0 bottom-17.5'>

                </div>
            </div>
            <div className='flex flex-col gap-10 p-5 lg:pt-0 items-center text-neutral-950'>
                <div className='flex flex-col gap-5 items-center'>
                    <h2 className='flex flex-col text-4xl md:text-5xl lg:text-7xl font-extrabold uppercase text-center font-[inter] items-center leading-[115%]'>
                        <span className="hero-title flex flex-nowrap">
                            Scroll to 
                        </span>
                        <span className="hero-title flex flex-nowrap">
                            see the motion        
                        </span>            
                    </h2>
                    <p className='max-w-100 tracking-tight leading-5 text text-center flex flex-col opacity-70'>
                        <span>
                            Explore fluid animations and interactive experiences.
                        </span>
                        <span>
                            Just scroll down.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    )
}