const generateDXF = (width, height) => {
	function n(v) {
		return String(v);
	}
	// width = width.toString();
	// height = height.toString();

	let dxf = [
		// HEADER
		'0',
		'SECTION',
		'2',
		'HEADER',
		'9',
		'$ACADVER',
		'1',
		'AC1009',
		'0',
		'ENDSEC',

		// TABLES
		'0',
		'SECTION',
		'2',
		'TABLES',
		'0',
		'ENDSEC',

		// BLOCKS
		'0',
		'SECTION',
		'2',
		'BLOCKS',
		'0',
		'ENDSEC',

		// ENTITIES
		'0',
		'SECTION',
		'2',
		'ENTITIES',

		// E - rectangle - POLYLINE+VERTEX
		'0',
		'POLYLINE',
		'8',
		'0',
		'66',
		'1',
		'70',
		'1',

		'0',
		'VERTEX',
		'8',
		'0',
		'10',
		n(0),
		'20',
		n(0),
		'0',
		'VERTEX',
		'8',
		'0',
		'10',
		n(width),
		'20',
		n(0),
		'0',
		'VERTEX',
		'8',
		'0',
		'10',
		n(width),
		'20',
		n(height),
		'0',
		'VERTEX',
		'8',
		'0',
		'10',
		n(0),
		'20',
		n(height),

		'0',
		'SEQEND',

		// // E - rectangle - LWPOLYLINE - SUP
		// '0',
		// 'LWPOLYLINE',
		// '8',
		// '0', // 8 - warstwa (0)
		// '90',
		// '4', // 90 - liczba wierzchołków (4)
		// '70',
		// '1', // 70 - flagi = 1 → polyline zamknięta
		// '43',
		// '0.0',
		// // Wierzchołki:
		// '10',
		// '0',
		// '20',
		// '0', // (0,0)
		// '10',
		// n(width),
		// '20',
		// '0', // (width,0)
		// '10',
		// n(width),
		// '20',
		// n(height), // (width,height)
		// '10',
		// '0',
		// '20',
		// n(height), // (0,height)

		// // RECTANGLE - LINES - SUP
		// // Dolna krawędź (0,0) → (100,0)
		// '0',
		// 'LINE',
		// '8',
		// '0',
		// '10',
		// '0',
		// '20',
		// '0',
		// '11',
		// '100',
		// '21',
		// '0',

		// // Prawa krawędź (100,0) → (100,50)
		// '0',
		// 'LINE',
		// '8',
		// '0',
		// '10',
		// '100',
		// '20',
		// '0',
		// '11',
		// '100',
		// '21',
		// '50',

		// // Górna krawędź (100,50) → (0,50)
		// '0',
		// 'LINE',
		// '8',
		// '0',
		// '10',
		// '100',
		// '20',
		// '50',
		// '11',
		// '0',
		// '21',
		// '50',

		// // Lewa krawędź (0,50) → (0,0)
		// '0',
		// 'LINE',
		// '8',
		// '0',
		// '10',
		// '0',
		// '20',
		// '50',
		// '11',
		// '0',
		// '21',
		// '0',

		// END
		'0',
		'ENDSEC',
		'0',
		'EOF',
	].join('\n');

	return dxf;
};

const button = document.getElementById('generate');

button.addEventListener('click', () => {
	const width = Number(document.getElementById('width').value);
	const height = Number(document.getElementById('height').value);

	const dxfContent = generateDXF(width, height);

	document.getElementById('preview').textContent = dxfContent;

	const blob = new Blob([dxfContent], { type: 'application/dxf' });
	const url = URL.createObjectURL(blob);

	const a = document.createElement('a');
	a.href = url;
	a.download = `rectangle-${width}-${height}.dxf`;
	a.click();

	URL.revokeObjectURL(url);
});
