/** @format */

import axios from 'axios';
import { useState } from 'react';
import './MainPage.css';

export function MainPage() {
	const [toggle, setToggle] = useState(false);
	const [inputText, setInputText] = useState('');
	const [wordInfo, setWordInfo] = useState(null);

	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const [font, setFont] = useState('serif');

	const displayText = (event) => {
		setInputText(event.target.value);
		setError(null);
	};
	const changeBg = () => {
		setToggle(!toggle);
	};

	const dictionaryApi = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
	const getWord = async () => {
		if (!inputText.trim()) return;
		try {
			setIsLoading(true);
			setError(null);
			setWordInfo(null);

			const response = await axios.get(dictionaryApi + inputText);
			setWordInfo(response.data);
		} catch (err) {
			console.error('Error fetching the word:', err);
			setError('Failed to fetch the word. Please try again.');
		} finally {
			setIsLoading(false);
		}
	};

	const handleWord = (event) => {
		if (event.key === 'Enter') getWord();
	};

	const pronounceWord = (entry) => {
		const audioSrc = entry?.phonetics?.find((p) => p.audio)?.audio;
		if (audioSrc) {
			const audio = new Audio(audioSrc);
			audio.play();
		}
	};
	const fontMap = {
		serif: 'serif',
		sans: 'sans-serif',
		mono: 'monospace',
	};
	return (
		<div
			className={toggle ? 'dark' : 'page'}
			style={{ fontFamily: fontMap[font] }}>
			<header>
				<div className='logo'>
					<img
						src={
							toggle
								? 'images/dictionary-darkmode.png'
								: 'images/dictionary.png'
						}
						alt='Dictionary Logo'
					/>
				</div>
				<div className='nav'>
					<div className='dropdown'>
						<select
							name='dropdown'
							id='dropdown'
							className={toggle ? 'drop-color' : ''}
							value={font}
							onChange={(e) => {
								setFont(e.target.value);
							}}>
							<option value='serif'>Serif</option>
							<option value='sans'>San-Serif</option>
							<option value='mono'>Mono</option>
						</select>
					</div>
					<div className='switch'>
						<input type='checkbox' id='toggle-switch' onClick={changeBg} />
						<label htmlFor='toggle-switch'></label>
					</div>
					<img
						src={toggle ? 'images/moon-darkmode.png' : 'images/moon.png'}
						alt='Moon Icon'
					/>
				</div>
			</header>

			<main>
				<div className='search-field'>
					<input
						type='text'
						name='input'
						value={inputText}
						onChange={displayText}
						onKeyDown={handleWord}
						placeholder='Search for any word...'
						style={{ fontFamily: fontMap[font], fontSize: '1.5rem' }}
					/>
					<img
						src='images\\search-icon.png'
						alt='Search Icon'
						onClick={getWord}
					/>
				</div>

				{isLoading && <p className='loading'>Loading...</p>}
				{error && <p className='error'>{error}</p>}

				{wordInfo &&
					!isLoading &&
					!error &&
					wordInfo.map((entry, i) => {
						const groupedMeanings =
							entry?.meanings?.reduce((acc, meaning) => {
								const pos = meaning.partOfSpeech || 'other';
								if (!acc[pos]) acc[pos] = [];
								acc[pos].push(meaning);
								return acc;
							}, {}) || {};

						return (
							<div className='dictionary-content' key={i}>
								<div className='dictionary-header'>
									<div className='dictionary-word'>
										<h1>{entry?.word}</h1>
										<p>
											{entry?.phonetics?.[0]?.text || entry?.phonetic || ''}
										</p>
									</div>
									<button
										className='play-btn'
										onClick={() => pronounceWord(entry)}
										aria-label='Play pronunciation'>
										<img src='images\\play.png' alt='' />
									</button>
								</div>

								{Object.keys(groupedMeanings).map((pos) => (
									<section key={pos} className='meaning-container'>
										<div className='line'>
											<p className='wordclass'>{pos}</p>
											<div>
												<hr />
											</div>
										</div>

										{groupedMeanings[pos].map((meaning, mIndex) => (
											<div key={mIndex} className='meaning-block'>
												<div className='meaning'>
													<h2>Meaning</h2>
													<ul>
														{meaning.definitions?.map((def, dIndex) => (
															<li key={dIndex}>
																{def.definition}
																{def.example && (
																	<span className='example'>
																		"{def.example}"
																	</span>
																)}
																{def.synonyms && def.synonyms.length > 0 && (
																	<div className='def-synonyms'>
																		<strong>Synonyms:</strong>
																		{def.synonyms.join(', ')}
																	</div>
																)}
															</li>
														))}
													</ul>

													{meaning.synonyms && meaning.synonyms.length > 0 && (
														<div className='synonyms'>
															<p>Synonyms</p>
															<p className='Synonyms-p'>
																{meaning.synonyms.join(', ')}
															</p>
														</div>
													)}
												</div>
											</div>
										))}

										<hr />
										<div className='synonyms source'>
											<p>Source</p>
											<p className=' source-p'>
												<a
													className={toggle ? 'source-a' : ''}
													href={entry?.sourceUrls?.[0] || '#'}
													target='_blank'
													rel='noreferrer'>
													{entry?.sourceUrls?.[0] || 'source'}
												</a>
											</p>
										</div>
									</section>
								))}
							</div>
						);
					})}
			</main>
		</div>
	);
}
