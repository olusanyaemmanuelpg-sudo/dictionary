/** @format */

import { useState } from 'react';
import './MainPage.css';

export function MainPage() {
	const [toggle, setToggle] = useState(false);
	const changeBg = () => {
		if (toggle) {
			setToggle(false);
		} else {
			setToggle(true);
		}
	};
	return (
		<div className={toggle ? 'dark' : 'page'}>
			<header>
				<div className='logo'>
					<img src='images\dictionary.png' alt='Dictionary Logo' />
				</div>
				<div className='nav'>
					<div className='dropdown'>
						<select name='dropdown' id='dropdown'>
							<option value='name'>Serif</option>
							<option value='name'>San-Serif</option>
							<option value='name'>Mono</option>
						</select>
					</div>
					<div className='switch'>
						<input type='checkbox' id='toggle-switch' onClick={changeBg} />
						<label htmlFor='toggle-switch'></label>
					</div>
					<img src='images\moon.png' alt='Moon Icon' />
				</div>
			</header>
			<main>
				<div className='search-field'>
					<input type='text' name='input' />
					<img src='images\search-icon.png' alt='Search Icon' />
				</div>
				<div className='dictionary-content'>
					<div className='dictionary-header'>
						<div className='dictionary-word'>
							<h1>Keyboard</h1>
							<p>/'ki:bc:d/</p>
						</div>
						<img src='images\play.png' alt='' />
					</div>
					<div className='line'>
						<p className='wordclass'>noun</p>
						<div>
							<hr />
						</div>
					</div>
					<div className='meaning'>
						<h2>Meaning</h2>
						<ul>
							<li>
								(etc.) A set of keys used to operate a typewritter, computer
								etc.
							</li>
							<li>
								A component of many instruments including the piano, organ, and
								harphicord consisting of usually blank and white keys that cause
								different tones to be produced when struck.
							</li>
							<li>
								A device with keys of a musical keyboard, used to contral
								electronic sound-producing devices which may be built into oor
								separate from the keyboard device.
							</li>
						</ul>
						<div className='synonyms'>
							<p>Synonyms</p>
							<p className='Synonyms-p'>electronic keyboard</p>
						</div>
					</div>
					<div className='line'>
						<p className='wordclass'>verb</p>
						<div>
							<hr />
						</div>
					</div>
					<div className='meaning'>
						<h2>Meaning</h2>
						<ul>
							<li>To type on a computer keyboard.</li>
							<span className='example'>
								" Keyboarding is the part of the job I hate the most"
							</span>
						</ul>
						<hr />
						<div className='synonyms source'>
							<p>Source</p>
							<p className=' source-p'>
								<a
									href='https://en.wiktionary.org/wiki/keyboard'
									target='_blank'>
									https://en.wiktionary.org/wiki/keyboard
								</a>
							</p>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
