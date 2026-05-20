import Button from "../Button/button";
import successimg from '../assets/images/icon-success.svg';
import './Success.css';

function Success({ show, email }) {
    const handleDismiss = () => {
            window.location.reload();
    }
    return(
        show && (
            <>
                <div className="success">
                    <div className="successimgsection">
                    <img src={successimg} alt="Success" />
                    </div>
                    <h1>Thanks for subscribing!</h1>

                    <p>A confirmation email has been sent to <b>{email}</b>. 
                    Please open it and click the button inside to confirm your subscription.</p>

                    <Button btntext="Dismiss message" onClick={handleDismiss}/>
                </div>
            </>
        )
)}

export default Success;