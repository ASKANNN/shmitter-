import { useSelector, useDispatch } from "react-redux";
import { changeAvatar, changeName } from "../actions/userActions.js";

const Avatar = ({ size }) => {
    const dispatch = useDispatch();
    const avatar = useSelector(state => state.user.avatar);
    const name = useSelector(state => state.user.name);

    return (
        <img
            onClick={() => {
                const url = prompt('Enter new avatar url');
                dispatch(changeAvatar(url));
            }}
            onContextMenu={e => {
                e.preventDefault();
                const newName = prompt('Enter new name');
                dispatch(changeName(newName));
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar}
            alt={name}
        />
    );
};

export default Avatar;
