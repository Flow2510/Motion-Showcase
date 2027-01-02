import AnimatedCta from "./animatedcta/animatedcta";
import animatedCta from "./animatedcta/meta";
import Bento from "./bento/bento";
import bento from "./bento/meta";
import CardsFlowing from "./cardsflowing/cardsflowing";
import cardsFlowing from "./cardsflowing/meta";
import CircularStack from "./circularstack/circularstack";
import circularStack from "./circularstack/meta";
import ImageScrollFlow from "./Imagescrollflow/imagescrollflow";
import imageScrollFlow from "./Imagescrollflow/meta";
import ImageToCards from "./imagetocards/imagetocards";
import imageToCards from "./imagetocards/meta";
import InfiniteCarousel from "./infinitcarousel/infinitecarousel";
import infiniteCarousel from "./infinitcarousel/meta";
import InfiniteSlider from "./infiniteslider/infiniteslider";
import infiniteSlider from "./infiniteslider/meta";
import Marquee from "./marquee/marquee";
import marquee from "./marquee/meta";
import puzzleImage from "./puzzleimage/meta";
import PuzzleImage from "./puzzleimage/puzzleimage";
import rotatingGallery from "./rotatinggallery/meta";
import RotatingGallery from "./rotatinggallery/rotatinggallery";
import rotatingSlider from "./rotatingslider/meta";
import RotatingSlider from "./rotatingslider/rotatingslider";
import rotatingSphere from "./rotatingsphere/meta";
import RotatingSphere from "./rotatingsphere/rotatingsphere";
import scrollGallery from "./scrollgallery/meta";
import ScrollGallery from "./scrollgallery/scrollgallery";
import sectionSlide from "./sectionslide/meta";
import SectionSlide from "./sectionslide/sectionslide";
import slidesWipe from "./slideswipe/meta";
import SlidesWipe from "./slideswipe/slideswipe";
import svgHoverCards from "./svghovercards/meta";
import SvgHoverCards from "./svghovercards/svghovercards";
import textAnimations from "./textanimations/meta";
import TextAnimations from "./textanimations/textanimations";

export const animations = [
    {
        ...bento,
        component: Bento,
    },
    {
        ...infiniteCarousel,
        component: InfiniteCarousel,
    },
    {
        ...cardsFlowing,
        component: CardsFlowing,
    }, 
    {
        ...imageScrollFlow,
        component: ImageScrollFlow,
    },
    {
        ...svgHoverCards,
        component: SvgHoverCards,
    },
    {
        ...imageToCards,
        component: ImageToCards,
    },
    {
        ...rotatingSlider,
        component: RotatingSlider,
    }, 
    {
        ...circularStack,
        component: CircularStack,
    },
    {
        ...rotatingSphere,
        component: RotatingSphere,
    },
    {
        ...puzzleImage,
        component:PuzzleImage,
    },{
        ...infiniteSlider,
        component:InfiniteSlider,
    },
    {
        ...rotatingGallery,
        component: RotatingGallery,
    },
    {
        ...marquee,
        component: Marquee,
    },
    {
        ...slidesWipe,
        component: SlidesWipe,
    },
    {
        ...sectionSlide,
        component: SectionSlide,
    },
    {
        ...animatedCta,
        component: AnimatedCta,
    },{
        ...scrollGallery,
        component: ScrollGallery,
    },{
        ...textAnimations,
        component: TextAnimations
    }
]