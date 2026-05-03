import { WordGame } from './WordGame';

function App() {
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				marginTop: '50px',
				padding: '20px',
				borderRadius: '10px',
				boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
				backgroundColor: '#e0e0e0',
			}}
		>
			<h1 style={{ color: 'black' }}>Word Game</h1>
			<WordGame word="SPEND" />
		</div>
	);
}

export default App;

