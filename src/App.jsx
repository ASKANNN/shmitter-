import './App.css';
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";
import { Provider } from "react-redux";
import { store } from "./configureStore/store.js";

function App() {
    return (
        <Provider store={store}>
            <div className={'app'}>
                <Navigation />
                <Body />
            </div>
        </Provider>
    );
}

export default App;
