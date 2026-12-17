// A line at the top of every page that points to the newer version of this tool.
(function () {
	var NEW_SITE = 'https://rallis.github.io/MoDMaps3D/';
	var onMap = /load\.html$/.test(window.location.pathname);

	// On a map page the link opens the same map there. Only the names of the maps
	// shipped with the site are passed on: a map built here exists only here.
	var target = NEW_SITE;
	var shipped = /[?&]mapid=([A-Za-z0-9_.+-]+\.txt)(&|#|$)/.exec(window.location.search);
	if (onMap && shipped) target = NEW_SITE + 'load.html?mapid=' + shipped[1];

	var style = document.createElement('style');
	style.textContent =
		'#newversion { position: fixed; top: 0; left: 0; right: 0; z-index: 2000; box-sizing: border-box; padding: 9px 12px;' +
		' background: #f97316; color: #111; text-align: center; font: 15px/1.4 Helvetica, Arial, sans-serif; }' +
		'#newversion a { color: #111; font-weight: bold; text-decoration: underline; white-space: nowrap; }' +
		// The side panels of the map page start below the banner.
		'#leftmenu, #rightmenu, #leftminimized, #rightminimized { top: var(--banner) !important; }';
	document.head.appendChild(style);

	var banner = document.createElement('div');
	banner.id = 'newversion';
	banner.appendChild(document.createTextNode('There is a newer version of MoDMaps3D. '));
	var link = document.createElement('a');
	link.href = target;
	link.textContent = target === NEW_SITE ? 'Go to the new version \u2192' : 'Open this map in the new version \u2192';
	banner.appendChild(link);
	document.body.insertBefore(banner, document.body.firstChild);

	// It takes two lines on a narrow screen: make room for however tall it is.
	function makeRoom() {
		var height = banner.offsetHeight + 'px';
		document.documentElement.style.setProperty('--banner', height);
		if (!onMap) document.body.style.paddingTop = height;
	}
	makeRoom();
	window.addEventListener('resize', makeRoom);
})();
