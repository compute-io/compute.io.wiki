'use strict';

// MODULES //

var fs = require( 'fs' ),
	path = require( 'path' ),
	resolve = require( 'resolve' ),
	markdown = require( 'markdown-it' );


// VARIABLES //

var dirpath,
	filepath,
	reRequire,
	rePropModule;

// Resolve the location of main library:
filepath = resolve.sync( 'compute.io', {
	'basedir': __dirname
});

// Extract the directory path:
dirpath = path.dirname( filepath );

// Regular expression to match a require statement:
reRequire = /compute\.(\w+)\s*=\s*require\(\s*\'([\w\d-]*)\'\s*\)/g;

// Regular expression to capture an object property and a module name:
rePropModule = /compute\.(\w+)\s*=\s*require\(\s*\'([\w\d-]*)\'\s*\)/;


// FUNCTIONS //

/**
* FUNCTION: createMap()
*	Creates a function map.
*
* @private
* @returns {Object[]} function map
*/
function createMap() {
	var file,
		arr,
		len,
		tmp,
		out,
		i;

	// [0] Read the main library file (entry-point):
	file = fs.readFileSync( filepath, 'utf8' );

	// [1] Find all require statements:
	arr = file.match( reRequire );

	// [2] For each require statement, match the property name to the required module name...
	len = arr.length;
	out = {};
	for ( i = 0; i < len; i++ ) {
		tmp = arr[ i ].match( rePropModule );
		out[ tmp[1] ] = tmp[ 2 ];
	}
	// [3] Return the mapping:
	return out;
} // end FUNCTION createMap()

/**
* FUNCTION: getReadmeFiles( map )
*	Reads the README files for each mapped module.
*
* @private
* @param {Object} map - function-dependency mapping
* @returns {Object} hash containing dependency READMEs
*/
function getReadmeFiles( map ) {
	var keys = Object.keys( map ),
		len = keys.length,
		filepath,
		readme,
		dep,
		dir,
		out,
		key,
		i;

	out = {};
	for ( i = 0; i < len; i++ ) {
		key = keys[ i ];
		dep = map[ key ];

		// Resolve the dependency path:
		filepath = resolve.sync( dep, {
			'basedir': dirpath
		});

		// Get the dependency directory:
		dir = path.dirname( filepath );

		// Resolve the README filepath:
		filepath = path.resolve( dir, './../README.md' );

		// Get the README...
		if ( fs.existsSync( filepath ) ) {
			readme = fs.readFileSync( filepath, 'utf8' );
			out[ key ] = readme;
		} else {
			// TODO: throw an error. All deps should have READMEs.
			console.error( 'Missing readme: %s', keys[i] );
		}
	}
	return out;
} // end FUNCTION getReadmeFiles()

/**
* FUNCTION: parse( hash )
*	Parses and extracts various sections from a README.
*
* @private
* @param {Object} hash - README hash
* @returns {Object} hash of parsed READMEs
*/
function parse( hash ) {
	var keys = Object.keys( hash ),
		len = keys.length,
		tokens,
		str,
		i;

	for ( i = 0; i < len; i++ ) {
		str = hash[ keys[ i ] ];
		tokens = markdown().parse( str, {
			'references':{}
		});
		render( tokens );
	}
	return hash;
} // end FUNCTION parse()

/**
* FUNCTION: render( tokens )
*	Renders sections from a README.
*
* @private
* @param {Object[]} tokens - token array
* @returns {String} re-rendered README
*/
function render( tokens ) {
	var len = tokens.length,
		N = len - 1,
		tmp,
		str,
		t1,
		t,
		i;

	// [-] Initialize vars:
	str = '';
	i = 0;

	// [0] Find the first paragraph (badges)...
	for ( ; i < len; i++ ) {
		t = tokens[ i ];
		if ( t.type === 'paragraph_open' ) {
			break;
		}
	}
	i++;

	// [1] Render the badges:
	if ( i < N ) {
		str += badges( tokens[ i ] );
		str += newlines( 2 );
	}

	// [2] Find the first blockquote (description)
	for ( ; i < len; i++ ) {
		t = tokens[ i ];
		if ( t.type === 'blockquote_open' ) {
			break;
		}
	}
	i += 2;

	// [3] Render the description:
	if ( i < N ) {
		str += desc( tokens[ i ] );
		str += newlines( 2 );
	}

	// [4] Determine if we have an introduction:
	tmp = [];
	for ( ; i < len; i++ ) {
		t = tokens[ i ];
		if ( t.type === 'heading_open' ) {
			break;
		}
		tmp.push( t );
	}

	// [5] Render the introduction (if any):
	if ( tmp.length ) {
		str += intro( tmp );
		str += newlines( 2 );
	}

	// [6] Find the usage section:
	for ( ; i < len; i++ ) {
		t = tokens[ i ];
		t1 = tokens[ i+1 ];
		if ( t.type === 'heading_open' && t1.content === 'Usage' ) {
			break;
		}
	}
	i += 2;

	if ( i < N ) {
		// str += '## Usage';
		// str += newlines( 1 );
	}

	// [7] Find where the API begins:
	for ( ; i < len; i++ ) {
		t = tokens[ i ];
		if ( t.type === 'heading_open' && t.tag === 'h4' ) {
			break;
		}
	}
	i++;

	// [8] Render the function signature:
	if ( i < N ) {
		str += signature( tokens[ i ] );
		str += newlines( 2 );
	}

	// [9] Gather all usage documentation:
	tmp = [];
	for ( ; i < N; i++ ) {

	}

	console.log( str );
} // end FUNCTION render()

/**
* FUNCTION: newlines( [n] )
*	Adds newlines.
*
* @param {Number} [n] - number of lines to add
* @returns {String} newline sequence
*/
function newlines( num ) {
	var str = '',
		i, n;

	n = ( num !== void 0 ) ? num : 1;
	for ( i = 0; i < n; i++ ) {
		str += '\n';
	}
	return str;
} // end FUNCTION newlines()

/**
* FUNCTION: badges( token )
*	Renders badges.
*
* @private
* @param {Object} token
* @returns {String} rendered badges
*/
function badges( token ) {
	var kids = token.children,
		len = kids.length,
		badge,
		link,
		href,
		src,
		txt,
		str,
		t,
		i;

	str = '';
	for ( i = 0; i < len; i++ ) {
		t = kids[ i ];

		// [0] Start of new badge:
		if ( t.type === 'link_open' ) {
			link = new Array( 2 );
			href = t.attrs[ 0 ][ 1 ];
			link[ 2 ] = '[' + href + ']';
		}
		// [1] Badge content:
		else if ( t.type === 'image' ) {
			badge = new Array( 3 );
			badge[ 0 ] = '!';

			src = t.attrs[ 0 ][ 1 ];
			badge[ 2 ] = '[' + src + ']';

			txt = t.children[ 0 ].content;
			badge[ 1 ] = '[' + txt + ']';
		}
		// [2] Badge end:
		else if ( t.type === 'link_close' ) {
			link[ 1 ] = '[' + badge.join( '' ) + ']';
			str += link.join( '' );
		}
	}
	return str;
} // end FUNCTION badges()

/**
* FUNCTION: desc( token )
*	Renders the description.
*
* @private
* @param {Object} token
* @returns {String} rendered description
*/
function desc( token ) {
	return '> ' + token.content;
} // end FUNCTION desc()

/**
* FUNCTION: intro( tokens )
*	Renders an introduction (if any).
*
* @private
* @param {Object[]} tokens - token array
* @returns {String} rendered introduction
*/
function intro( tokens ) {
	if ( tokens.length ) {
		return tokens[ 1 ].content;
	}
	return '';
} // end FUNCTION intro()

/**
* FUNCTION: signature( token )
*	Renders a function signature.
*
* @private
* @param {Object} token
* @returns {String} rendered function signature
*/
function signature( token ) {
	return '#### ' + token.content;
} // end FUNCTION signature()


// RUN //

/**
* FUNCTION: run()
*
*/
function run() {
	var readmes,
		map;

	// [0] Create a function map:
	map = createMap();

	// [1] Load all dependency READMEs:
	readmes = getReadmeFiles( map );

	// [2] Extract relevant parts of each README:
	parse( readmes );
} // end FUNCTION run()


// EXPORTS //

module.exports = run;
