import { useParams } from "react-router-dom";
import { animations } from "../animations";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import ScrollInfo from "../components/scrollinfo/scrollinfo";
import ErrorPage from "./errorpage";

gsap.registerPlugin(ScrollTrigger)

type DemoPageProps = {
    readonly navigateWithTransition: (path: string) => void
}

export default function DemoPage({ navigateWithTransition }: DemoPageProps) {
    const { slug } = useParams();
    const animationIndex = animations.findIndex(a => a.name === slug)
    const animation = animations[animationIndex]


    if (!animation) {
        return <ErrorPage navigateWithTransition={navigateWithTransition}/>
    }

    const Component = animation.component

    return(
        <main 
            className="bg-neutral-50 w-full text-neutral-50"
        >
            <Component />
            {animation.scrollIcon &&
                <ScrollInfo 
                    drag={animation.drag}
                />
            }
         </main>
    )
}