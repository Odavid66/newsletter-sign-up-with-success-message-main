import './button.css';

function Button({btntext, type = "button", onClick}) {
    return(
        <button type={type} onClick={onClick} className="btn">
            {btntext}
        </button>
    )}

export default Button;