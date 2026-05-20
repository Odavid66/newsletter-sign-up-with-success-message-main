import Button from "../Button/button.jsx";
import ListItem from "../ListItem.jsx";
import './Mainpage.css';
import { useState } from "react";

function MainPage({ show, onSubmitEmail }) {
    const validateemail = (i) => {
        const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (regex.test(i)) {
            return true;
        }        return false;
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const emailInput = e.target.querySelector('#email');
        if (!emailInput.value || !validateemail(emailInput.value)) {
            setError(true);
        } else {
            setError(false);
            onSubmitEmail(emailInput.value);
        }
    }
    const [error, setError] = useState(false);
    return(
        show && (
            <div className="mainpage">
                <div className="mainpageformsection">
                    <h1>Stay updated!</h1>
                    <p>Join 60,000+ product managers receiving monthly updates on:</p>
                    <ul>
                        <ListItem text="Product discovery and building what matters" className="list-item"/>
                        <ListItem text="Measuring to ensure updates are a success" className="list-item"/>
                        <ListItem text="And much more!" className="list-item"/>
                    </ul>
                    <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email address</label>
                    <input  className={error && "email-input"} type="email" id="email" placeholder="email@company.com" />
                    <Button btntext="Subscribe to monthly newsletter" type="submit" />
                    </form>
                </div>
                <div className="mainpageimgsection"></div>
            </div>
        )
    )}

export default MainPage;