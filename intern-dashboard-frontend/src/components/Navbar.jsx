import React ,{useContext,useState}from 'react'
import { FaMoon, FaSun ,FaBars,FaTimes} from 'react-icons/fa'
import { ThemeContext } from '../context/ThemeContextProvider'
export  const Navbar = ({activePage,setActivePage}) => {
    const{theme,toggleTheme}=useContext(ThemeContext)
    const [menuOpen, setMenuOpen] = useState(false); // mobile menu toggle
    
    const navLinks = ["Home", "About", "Contact"]
  return (
    <div className='bg-gray-100 text-gray-900  border-gray-300  flex justify-between items-center dark:border-gray-600 dark:bg-gray-900 dark:text-white'>

            <div className='flex items-center  space-x-6 mx-auto container relative'>
               <nav className='ml-auto pr-6 border-gray-300 dark:text-white'>
               <img src="" alt="" className='w-36' />
                    <ul className='hidden md:flex space-x-50'>
                        {navLinks.map((link) => (
                             <li key={link}>
                              <a
                                href="#"
                                onClick={() => setActivePage(link)} // match function name
                                className={`transition-colors duration-200 ${
                                activePage === link // match state variable
                                   ? "underline font-bold text-blue-500"
                                   : "hover:underline"
                                }`}
                              >
                                 {link}
                               </a>
                              </li>
                      
                         ))}
                     </ul>
                </nav>
            </div>
       
        <button className='text-2xl text-dark' onClick={toggleTheme}>
            {theme === "light"?<FaMoon/>:<FaSun/>}
        </button>

        {/* Mobile Hamburger Icon */}
      <div className=" md:ml-4">
        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="absolute right-0 bg-gray-900 text-white shadow-lg rounded-lg mt-2 top-16 right-7 dark:bg-gray-900 flex flex-col items-center space-y-4 p-4 md:hidden  border-gray-300 dark:border-gray-600">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                onClick={() => {
                  setActivePage(link);
                }}
                className={`transition-colors duration-200 ${
                  activePage === link
                    ? "underline font-bold text-blue-500"
                    : "hover:underline"
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
export default Navbar

