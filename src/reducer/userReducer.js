import { CHANGE_AVATAR, CHANGE_NAME, CHANGE_STATS } from "../actions/userActions.js";

const initialState = {
    user: {
        name: 'Monster',
        avatar: 'https://gravatar.com/avatar/000?d=monsterid'
    },
    stats: {
        followers: 0,
        following: 0
    }
};

export const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return { ...state, user: { ...state.user, avatar: action.payload || state.user.avatar } };
        case CHANGE_NAME:
            return { ...state, user: { ...state.user, name: action.payload || state.user.name } };
        case CHANGE_STATS: {
            const { statsType, sum } = action.payload;
            let newValue = state.stats[statsType] + sum;
            if (newValue < 0) newValue = 0;

            let newStats = { ...state.stats, [statsType]: newValue };

            if (Math.random() > 0.5) {
                newStats[statsType] = newStats[statsType] + 1;
                console.log('Win');
            }

            return { ...state, stats: newStats };
        }
        default:
            return state;
    }
};
