// 
const media1 = window.matchMedia('(max-width: 800px)');
const number = document.getElementById('flex-num');

function updateNumber1(e) {
	number.textContent = e.matches
		? '+86 852...'
		: '+86 852 346 000';
}

media1.addEventListener('change', updateNumber1);
updateNumber1(media1);