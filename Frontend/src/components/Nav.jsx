import { useState } from 'react'
import { Link } from 'react-router-dom'
import "../css/Nav.css"
import "../css/ForsideHoved.css"

export default function Nav() {
    const [open, setOpen] = useState(false)
    return (
        // Navigasjonsmeny som leder til forskjellige sider
        <>
            <button onClick={() => setOpen(!open)} className='dropdown-trigger'>
                <img src="./public/menu.png" alt='Meny' className='menu-icon' />
            </button>
            {open && (
                <ul className="dropdown">
                    <li>
                        <img className='meny-rose' src="../src/assets/bilde/rose.png" alt="rose" />
                        <Link to="./OmOss">Om oss</Link>
                    </li>
                    <li>
                        <img className='meny-rose' src="../src/assets/bilde/rose.png" alt="rose" />
                        <Link to="./pages/Inspiration">Håndtverk og inspirasjon</Link>
                    </li>
                    <li>
                        <img className='meny-rose' src="../src/assets/bilde/rose.png" alt="rose" />
                        <Link to="./pages/Team">Lokallag</Link>
                    </li>
                    <li>
                        <img className='meny-rose' src="../src/assets/bilde/rose.png" alt="rose" />
                        <Link to="/courses">Kurs og aktiviteter</Link>
                    </li>
                    <li>
                        <img className='meny-rose' src="../src/assets/bilde/rose.png" alt="rose" />
                        <Link to="/">Hjem</Link>
                    </li>
                </ul>
            )}

        </>

        // <select className="dropdown">
        //     <option value="">Options</option>
        //     <option value="Option 2">Kurs og opplæring</option>
        //     <option value="Option 3">Håndtverk og aktiviteter</option>
        //     <option value="Option 4">Lokallag</option>
        //     <option value="Option 1">Kontakt Oss</option>
        // </select>

    );
}