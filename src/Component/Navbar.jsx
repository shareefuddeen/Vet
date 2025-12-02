import React from 'react'

const Navbar = () => {
  return (
  	<nav className="z-40 flex justify-between items-center gap-12 px-16 py-6 shadow">
  		<div>
  			<h1>vEt</h1>
  		</div>
  		<div>
  			<ul className="flex justify-center items-center gap-20">
  				<li><a href="#">servces</a></li>
  				<li><a href="#">why choose us</a></li>
  				<li><a href="#">about</a></li>
  			</ul>
  		</div>
  		<div><a className="bg-green-700 px-3 py-2 text-white font-bold hover:bg-green-600 transition rounded" href="#">contact</a></div>  		
  	</nav>
  )
}

export default Navbar;