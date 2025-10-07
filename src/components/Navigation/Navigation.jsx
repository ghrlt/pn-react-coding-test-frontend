import { NavLink } from 'react-router-dom';
import { FaHeart, FaPlus } from 'react-icons/fa';
import styles from './Navigation.module.css';

const Navigation = () => {
    return (
        <div className={styles.navigation}>
            <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} end>
                <FaHeart /> View favorites
            </NavLink>
            <NavLink to="/add" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} end>
                <FaPlus /> Add movie
            </NavLink>
        </div>
    );
};

export default Navigation;