import checkIcon from "./assets/images/icon-list.svg";
function ListItem({ text }) {
    return (
        <li className="list-item">
            <img src={checkIcon} alt="check icon" />
            <p>{text}</p>
        </li>
    );
}

export default ListItem;