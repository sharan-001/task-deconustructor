import { Link, NavLink, Outlet } from 'react-router-dom'
import { HelpCircle } from 'lucide-react'
import AtmosphereBackground from './AtmosphereBackground'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col justify-between select-none relative">
      {/* Background blobs */}
      <AtmosphereBackground />

      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#f8f9fd]/80 backdrop-blur-md border-b border-[#c2c7cf]/20 shadow-sm transition-all duration-300">
        <div className="flex justify-between items-center px-4 md:px-12 py-4 max-w-[1440px] mx-auto w-full">
          
          {/* Logo & Navigation */}
          <div className="flex items-center gap-6 md:gap-10">
            <Link 
              to="/" 
              className="font-sans text-xl md:text-2xl font-bold text-[#326085] tracking-tight hover:opacity-85 transition-opacity"
            >
              FocusFlow
            </Link>
            <nav className="hidden md:flex gap-6 items-center">
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => 
                  `font-medium text-sm transition-all pb-1 ${
                    isActive ? 'text-[#326085] border-b-2 border-[#326085]' : 'text-[#42474e] hover:text-[#326085]'
                  }`
                }
              >
                Dashboard
              </NavLink>
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  `font-medium text-sm transition-all pb-1 ${
                    isActive ? 'text-[#326085] border-b-2 border-[#326085]' : 'text-[#42474e] hover:text-[#326085]'
                  }`
                }
              >
                Workspaces
              </NavLink>
            </nav>
          </div>

          {/* Right Action Tools */}
          <div className="flex items-center gap-4">
            <button className="text-[#326085] hover:bg-[#326085]/10 p-2 rounded-full transition-colors cursor-pointer">
              <HelpCircle className="w-5 h-5" />
            </button>
            
            {/* User Profile Avatar */}
            <Link 
              to="/dashboard" 
              className="w-8 h-8 rounded-full overflow-hidden border border-[#c2c7cf] ml-2 block hover:opacity-85 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="View Dashboard"
            >
              <img 
                alt="User profile" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHWhB-TQcC8-HRFFGmGT4WmB272WZ3LHs8JO-yhH8coy-0tMoIgKziVYSequqrdUxvT3mrMmn6ni_1Tjst6BXZ3kC8cmwOQI_6AS2b47wYhYmheh8BX2Ctg1U4_e2zuIRjGcZ-7ypznYV340-5iz9-l8jVgkhzn00-kdDP07tUO9owbZts5yY8anN-6jnxRn3jw9ovdnzEfxcN_dGnNoqth1L2gmDW--s_2u16g9_EqOfbgHNOjyrA7qe11puaukxzC4MKyEjO9kbe"
              />
            </Link>
          </div>
          
        </div>
      </header>

      {/* Main Outlet for routing step screens */}
      <main className="flex-grow pt-24">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full py-8 bg-[#f8f9fd] border-t border-[#c2c7cf]/20 z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-12 gap-4 max-w-[1440px] mx-auto w-full">
          <div className="flex flex-col gap-1 items-center md:items-start">
            <span className="font-bold text-[#326085] text-lg">FocusFlow</span>
            <p className="text-xs text-[#585d5f] text-center md:text-left">
              &copy; {new Date().getFullYear()} FocusFlow Decomposition. Designed for Deep Work.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-[#42474e]">
            <a className="hover:text-[#326085] hover:underline transition-colors cursor-pointer">Help Center</a>
            <a className="hover:text-[#326085] hover:underline transition-colors cursor-pointer">Privacy Policy</a>
            <a className="hover:text-[#326085] hover:underline transition-colors cursor-pointer">Terms of Service</a>
            <a className="hover:text-[#326085] hover:underline transition-colors cursor-pointer font-medium text-[#326085]">About Focus</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
