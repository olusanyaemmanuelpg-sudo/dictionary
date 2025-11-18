/** @format */

import './MainPage.css';

export function MainPage() {
	return (
		<div className='page'>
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
						<input type='checkbox' id='toggle-switch' />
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
				<div className='dictionay-content'></div>
			</main>
		</div>
	);
}
