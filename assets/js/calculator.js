let metronomeInterval = null;
let subdivisionTimeouts = [];
let audioNormal = new Audio('/metronome/assets/audio/Woodblock_Metronome_1.mp3');
let audioAccent = new Audio('/metronome/assets/audio/Woodblock_Metronome_3.mp3');
let audioSubdivisionAccent = new Audio('/metronome/assets/audio/Woodblock_Metronome_2.mp3');
let tapTimes = [];
let isPlaying = false;
function calculate() {
	const tempo = input.get('tempo').gt(0).val();
	const beats = input.get('beats').val();
	const division = input.get('division').val();
	if(!input.valid()) return;
	if(isPlaying){
		stopMetronome();
		output.val('Start').set('action-button');
		isPlaying = false;
	}
	else {
		startMetronome(tempo, beats, division);
		output.val('Stop').set('action-button');
		isPlaying = true;
		setTempoName(tempo);
	}
}

function tapTempo() {
	const tapButton = _('additional-action-button');
	const currentTime = Date.now();
	const maxTaps = 8;
	tapTimes.push(currentTime);

	if (tapTimes.length > 1) {
		const intervals = [];
		for (let i = 1; i < tapTimes.length; i++) {
			intervals.push(tapTimes[i] - tapTimes[i - 1]);
		}

		const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;

		const bpm = Math.round(60000 / avgInterval);

		_('tempo').value = bpm;
		stopMetronome();
	}

	if (tapTimes.length > maxTaps) {
		tapTimes.shift();
	}
}
const subtract = () => {
	const beats = input.get('tempo').val();
	if(beats > 1){
		_('tempo').value = beats - 1;
	}
}
const add = () => {
	const beats = input.get('tempo').val();
	_('tempo').value = beats + 1;
}
function startMetronome(tempo, beats, subdivision) {
	initializeVisual(beats);
	const lineSpans = document.querySelectorAll('.result-metronome__line span');
	const beatDuration = (60 / tempo) * 1000;
	const noteDuration = beatDuration / subdivision;

	let currentBeat = 0;

	function playSound() {
		for (let i = 0; i < subdivision; i++) {
			
			const timeout = setTimeout(() => {
				if (i === 0) {
					if (currentBeat === 1) {
						audioAccent.currentTime = 0;
						audioAccent.play();
					} else if (subdivision > 1) {
						audioSubdivisionAccent.currentTime = 0;
						audioSubdivisionAccent.play();
					} else {
						audioNormal.currentTime = 0;
						audioNormal.play();
					}
				} else {
					audioNormal.currentTime = 0;
					audioNormal.play();
				}
			}, i * noteDuration);
			subdivisionTimeouts.push(timeout);
		}
		lineSpans.forEach((span, index) => {
			span.classList.toggle('active', index === currentBeat);
		});

		currentBeat = (currentBeat + 1) % beats;
	}

	metronomeInterval = setInterval(playSound, beatDuration);
}

function stopMetronome() {
	if (metronomeInterval !== null) {
		clearInterval(metronomeInterval);
		metronomeInterval = null;
	}

	subdivisionTimeouts.forEach(clearTimeout);
	subdivisionTimeouts = [];
	output.val('Start').set('action-button');
	isPlaying = false;
}

function initializeVisual(beats) {
	const lineContainer = $('.result-metronome__line');
	lineContainer.innerHTML = '';
	for (let i = 0; i < beats; i++) {
		const beatSpan = document.createElement('span');
		lineContainer.appendChild(beatSpan);
	}
}

function setTempoName(bpm){
	const tempos = [
		{
			name: 'larghissimo',
			min: 1,
			max: 24
		},
		{
			name: 'grave',
			min: 25,
			max: 45
		},
		{
			name: 'largo',
			min: 40,
			max: 60
		},
		{
			name: 'adagio',
			min: 60,
			max: 70
		},
		{
			name: 'andante',
			min: 70,
			max: 80
		},
		{
			name: 'moderato',
			min: 80,
			max: 100
		},
		{
			name: 'allegretto',
			min: 100,
			max: 110
		},
		{
			name: 'allegro',
			min: 110,
			max: 156
		},
		{
			name: 'vivace',
			min: 156,
			max: 168
		},
		{
			name: 'presto',
			min: 168,
			max: 200
		},
		{
			name: 'prestissimo',
			min: 200,
			max: 1000000
		},
	];

	const filteredTempos = tempos.filter((tempo) => {
		return bpm >= tempo.min && bpm <= tempo.max;
	});
	let result = [];
	filteredTempos.forEach((tempo) => {
		result.push(tempo.name.toUpperCase());
	});
	result = result.join(' - ');
	output.val(result).set('timer-time');
	output.val(bpm).set('BPM');
}