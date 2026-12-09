import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import { useEffect, useState } from 'react'
import HomePage from './pages/homepage'
import DemoPage from './pages/demopage'
import ScrollToTop from './components/scrolltotop/scrolltotop'
import Header from './components/header/header'
import AnimatedTransition from './components/animatedtransition/animatedtransition'
import Loader from './components/loader/loader'

function App() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024)
  const [displayMode, setDisplayMode] = useState<'grid' | 'slider'>("slider")
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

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
      navigate(path);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
    }, 450);
  };
    
  return (
    <>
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
      />
      <Routes>
        <Route path='/' element={<HomePage isDesktop={isDesktop} displayMode={displayMode} setDisplayMode={setDisplayMode} navigateWithTransition={navigateWithTransition}/>}/>
        <Route path='/animations/:slug' element={<DemoPage />}/>
      </Routes>
      {pathname === "/" &&
        <footer
          className='lg:hidden w-full p-5 bg-neutral-200 flex flex-col gap-5'
        >
          <div className='h-px w-full bg-neutral-950'>

          </div>
          <div className='w-full flex justify-between'>
            <div>
              <NavLink to={'https://www.florian-sendra.dev/'}>
                The Motion Library
              </NavLink>
            </div>
            <div className='flex gap-2.5'>
              <a href="/">
                <img 
                  src="/icons/logo.jpg" 
                  className="w-6 h-6 rounded-[3px]" 
                  alt="" 
                  aria-label="Go to my website"
                />
              </a>
              <a href="/">
                <img 
                  src="/icons/square-github-brands-solid.png" 
                  className="w-6 h-6" 
                  alt="" 
                  aria-label="Go to my Github profil"
                />
              </a>
              <a href="/">
                <img 
                  src="/icons/square-linkedin-brands-solid.png" 
                  className="w-6 h-6" 
                  alt="" 
                  aria-label="Go to my Linkedin profil"
                />
              </a>
            </div>
          </div>        
        </footer>
      }
    </>
  )
}

export default App

// animer le site
// refaire le slider pour pouvoir scroll sur toute la page