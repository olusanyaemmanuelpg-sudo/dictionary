/** @format */
import { MainPage } from './components/MainPage';
import { Route, Routes } from 'react-router';
import './App.css';

function App() {
	return (
		<Routes>
			<Route path='/' element={<MainPage />} />
		</Routes>
	);
}

export default App;
