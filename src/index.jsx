import React from 'react'
import * as ReactDOM from 'react-dom/client'
import './css/style.css'
import '../src/less/style.less'
import '../src/sass/style.sass'
import '../src/sass/style.scss'
import '@model/lodash'

import logo from './assets/icon-square-big.png'
const App = () => (
	<div className="container">
		<h1>WEBPACK TRAINING</h1>
		<img src={logo} alt="Webpack Logo" style={{ display: 'block', margin: '30px auto', width: 150 }} />
		<hr />
		<div className="less-demo">
			<h2>Less</h2>
		</div>
		<hr />
		<div className="scss-demo">
			<h2 style={{ color: 'navy', textAlign: 'center' }}>Scss</h2>
		</div>
		<hr />
		<div className="sass-demo">
			<h2 style={{ color: 'purple', textAlign: 'center' }}>Sass</h2>
		</div>
	</div>
)
const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<App />)