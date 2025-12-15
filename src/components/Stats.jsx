import { useSelector, useDispatch } from "react-redux";
import Avatar from "./Avatar.jsx";
import { changeStats } from "../actions/userActions.js";

const Stats = () => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.user);
    const stats = useSelector(state => state.stats);

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar />
                {user.name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => dispatch(changeStats('followers', 1))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(changeStats('followers', -1));
                    }}
                >
                    Followers: {stats.followers}
                </div>
                <div
                    onClick={() => dispatch(changeStats('following', 1))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(changeStats('following', -1));
                    }}
                >
                    Following: {stats.following}
                </div>
            </div>
        </div>
    );
};

export default Stats;
