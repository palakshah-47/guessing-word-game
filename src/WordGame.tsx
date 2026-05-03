import { useState } from 'react';

interface CellData {
	letter: string;
	color: 'green' | 'yellow' | 'red' | '';
}

export const WordGame = ({ word }: { word: string }) => {
	const [grid, setGrid] = useState<CellData[][]>(
		Array.from({ length: word.length }, () =>
			Array.from({ length: word.length }, () => ({ letter: '', color: '' })),
		),
	);
	const [inputValue, setInputValue] = useState('');
	const [count, setCount] = useState(0);
	const [gameOver, setGameOver] = useState(false);

	const checkGuess = (guess: string[]) => {
		const newGrid = [...grid];
		guess.forEach((letter, idx) => {
			let color: 'green' | 'yellow' | 'red' = 'red';
			if (letter === word[idx]) {
				color = 'green';
			} else if (word.includes(letter)) {
				color = 'yellow';
			}
			newGrid[count][idx] = { letter, color };
		});
		if (guess.every((letter, idx) => letter === word[idx])) {
			setGameOver(true);
		}
		setGrid(newGrid);
	};

	const handleGuess = () => {
		if (count > word.length - 1) return;
		setCount(count + 1);
		const newRow = inputValue.toUpperCase().split('');
		// const newGrid = [...grid];
		checkGuess(newRow);
		setInputValue('');
	};

	return (
		<>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: `repeat(${word.length}, 40px)`,
					gap: '10px',
					justifyContent: 'center',
					alignItems: 'center',
				}}
			>
				{grid.map((row, rIdx) =>
					row.map((cell, cIdx) => (
						<div
							key={`${rIdx}-${cIdx}`}
							style={{
								width: '40px',
								height: '40px',
								border: '1px solid black',
								display: 'flex',
								justifyContent: 'center',
								alignItems: 'center',
								backgroundColor: cell.color || 'white',
							}}
						>
							{cell.letter}
						</div>
					)),
				)}
			</div>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					handleGuess();
				}}
			>
				<input
					type="text"
					placeholder="Enter your guess"
					value={inputValue}
					style={{ marginTop: '20px', padding: '10px', fontSize: '16px' }}
					onChange={(e) => setInputValue(e.target.value)}
				/>
				<button
					type="submit"
					style={{ marginTop: '20px', padding: '10px', fontSize: '16px' }}
					disabled={
						gameOver || count > word.length - 1 || inputValue.length !== word.length
					}
				>
					Submit
				</button>
			</form>
			{gameOver ? (
				<h2 style={{ color: 'green', marginTop: '20px' }}>
					Congratulations! You've guessed the word!
				</h2>
			) : count > word.length - 1 ? (
				<h2 style={{ color: 'red', marginTop: '20px' }}>
					Game Over You Lost! The correct word was: {word}
				</h2>
			) : null}
		</>
	);
};
