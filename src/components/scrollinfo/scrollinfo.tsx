type ScrollInfoTypes = {
    readonly drag: boolean;
}

export default function ScrollInfo({ drag } : ScrollInfoTypes) {
    return(
        drag ?
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 text-neutral-950 flex flex-col items-center gap-2.5">
                <p className="text-xs tracking-wider uppercase font-bold">Drag or Scroll</p>
                <div className="flex items-center gap-1">
                    <div className="h-7">
                        <img src='/icons/arrow-down-long-solid.png' className="h-full w-full rotate-90" alt="" />
                    </div> 
                    <div className="h-1.5 w-1.5 bg-neutral-950 rounded-full"></div>
                    <div className="h-7">
                        <img src='/icons/arrow-down-long-solid.png' className="h-full w-full -rotate-90" alt="" />
                    </div>                
                </div>
            </div>
        :
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 text-neutral-950 flex flex-col items-center gap-1.5">
            <p className="text-xs tracking-wider uppercase font-semibold">Scroll to Animate</p>
            <div className="flex flex-col items-center gap-1">
                <div className="h-1.25 w-1.25 bg-neutral-950 rounded-full"></div>
                <div className="h-7">
                    <img src='/icons/arrow-down-long-solid.png' className="h-full w-full" alt="" />
                </div>                
            </div>
        </div>
    )
}