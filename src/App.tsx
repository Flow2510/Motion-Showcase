import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import { useEffect, useState } from 'react'
import HomePage from './pages/homepage'
import DemoPage from './pages/demopage'
import ScrollToTop from './components/scrolltotop/scrolltotop'
import Header from './components/header/header'
import AnimatedTransition from './components/animatedtransition/animatedtransition'
import Loader from './components/loader/loader'
import Footer from './components/footer/footer'
import GalleryPage from './pages/gallerypage'
import ErrorPage from './pages/errorpage'

function App() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024)
  const [displayMode, setDisplayMode] = useState<'grid' | 'slider'>("slider")
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleResize = () => {
      if(window.innerWidth > 1024) {
        setIsDesktop(true)
      } else {
        setIsDesktop(false)
      }
    }

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  })

  const navigateWithTransition = (path: string) => {
    if (isTransitioning || pathname === path) return;

    setIsTransitioning(true);

    setTimeout(() => {
      void (async () => {
        try {
          await navigate(path);
        } finally {
          setTimeout(() => setIsTransitioning(false), 500);
        }
      })();
    }, 450);
  };
    
  return (
    <div className='bg-neutral-200'>
      <ScrollToTop />
      {isLoading && 
        <Loader
          isLoading={isLoading}
          setIsLoading={setIsLoading}
        />
      }
      {isTransitioning &&
        <AnimatedTransition
          setIsTransitioning={setIsTransitioning}
        />
      }
      <Header 
        navigateWithTransition={navigateWithTransition}
        pathname={pathname}
      />
      <Routes>
        <Route path='/' element={<HomePage isDesktop={isDesktop} displayMode={displayMode} setDisplayMode={setDisplayMode} navigateWithTransition={navigateWithTransition} />}/>
        <Route path='/animations/:slug' element={<DemoPage />}/>
        <Route path='/gallery' element={<GalleryPage navigateWithTransition={navigateWithTransition} />}/>
        <Route path='*' element={<ErrorPage navigateWithTransition={navigateWithTransition} />}/>
      </Routes>
      {pathname === "/" &&
        <Footer />
      }
    </div>
  )
}

export default App

// remplacer les images par picture avec plusieurs tailles pour perf mobile
// faire menu
// refaire loader et transition