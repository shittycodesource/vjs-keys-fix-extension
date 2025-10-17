var v;
var playButton;
var isPaused = false;
var isStarted = false;
var time;

let checkInteval;

window.addEventListener("load", () => {
	console.log("> Video player extension loaded");
	
	checkInteval = setInterval(() => {
		console.log('> Check for video element...');

		if (document.querySelector(".vjs-tech")) {
			console.log("> Loaded, clear interval");

			startExtension();
			
			clearInterval(checkInteval);
		}
	}, 2000)
})

function startExtension() {
	v = document.querySelector("#vjs_video_3_html5_api");
	playButton = document.querySelector(".media-play");
	isPaused = false;
	isStarted = false;
	time = 5;

	playButton.addEventListener("click", () => {
		if (isStarted == false) {
			isStarted = true;

			console.log("Pause and Arrow shall work now.");
			startHandlers();
		}
	})

	function startHandlers() {
		if (playButton.classList.contains('media-play--paused')) {
			playButton.querySelector(".media-play").classList.remove("media-play--pause");
		} 

		window.addEventListener("keydown", (event) => {
			event.preventDefault();
			
			if (event.keyCode == 32) {
				if (isPaused == true) {
					v.play();

					v.parentElement.classList.remove("vjs-paused");
					v.parentElement.classList.add("vjs-playing");
				} else {
					v.pause();

					v.parentElement.classList.add("vjs-paused");
					v.parentElement.classList.remove("vjs-playing");
				}

				playButton.classList.toggle("media-play--pause");
				isPaused = !isPaused;
			}

			if (event.keyCode == 37) {
				v.currentTime -= time;
				console.log("> Video Back 5");
			} else if(event.keyCode == 39) {
				v.currentTime += time;
				console.log("> Video Forward 5");
			}

			console.group("> Extension Debug data");
			console.log("> videoBar", videoBar);
			console.log("> playButton", playButton);
			console.log("> playButton.classList", playButton.classList);
			console.log("> playButton is pause", playButton.classList.contains("media-play--pause"));
			console.log("> isPaused", isPaused);
			console.groupEnd();

			return false;
		})
	}

}