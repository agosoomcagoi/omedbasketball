"use strict";


//** opposing team logo/image
const scheduleOpponentImages = document.querySelectorAll(".scheduleopponentimage");
scheduleOpponentImages.forEach( scheduleOpponentImage => {
  scheduleOpponentImage.addEventListener("error", function() {
    this.onerror = null; // Prevent infinite loops
    scheduleOpponentImage.src = "/images/assists/opponentslogo/scheduleopponentimage.png";
  } );
} );

//** poster one image
const posterOneImages = document.querySelectorAll(".posteroneimage");
posterOneImages.forEach( posterOneImage => {
  posterOneImage.addEventListener("error", function() {
    this.onerror = null; // Prevent infinite loops
    posterOneImage.src = "/images/assists/crest.jpg";
  } );
} );

//** poster two image
const posterTwoImages = document.querySelectorAll(".postertwoimage");
posterTwoImages.forEach( posterTwoImage => {
  posterTwoImage.addEventListener("error", function() {
    this.onerror = null; // Prevent infinite loops
    posterTwoImage.src = "/images/assists/posts/omedactionvii.jpg";
  } );
} );

//** post image
const postImages = document.querySelectorAll(".postimage");
postImages.forEach( postImage => {
  postImage.addEventListener("error", function() {
    this.onerror = null; // Prevent infinite loops
    postImage.src = "/images/assists/posts/omedactioniv.jpg";
  } );
} );

//** player image
const playerImages = document.querySelectorAll(".playerimage");
playerImages.forEach( playerImage => {
  playerImage.addEventListener("error", function() {
    this.onerror = null; // Prevent infinite loops
    playerImage.src = "/images/assists/players/omedplayeri.jpg";
  } );
} );

//** staff image
const staffImages = document.querySelectorAll(".staffimage");
staffImages.forEach( staffImage => {
  staffImage.addEventListener("error", function() {
    this.onerror = null; // Prevent infinite loops
    staffImage.src = "/images/assists/staff/omedstaffi.jpg";
  } );
} );

//** history image
const historyImages = document.querySelectorAll(".historyimage");
historyImages.forEach( historyImage => {
  historyImage.addEventListener("error", function() {
    this.onerror = null; // Prevent infinite loops
    historyImage.src = "/images/assists/omedowner.png";
  } );
} );

//** video source
// const videoSrcs = document.querySelectorAll(".videosrc");
// const videoSources = document.querySelectorAll(".videosource");
// videoSources.forEach( videoSource => {
//   videoSource.addEventListener("error", function() {
//     this.onerror = null; // Prevent infinite loops
//     videoSource.src = "videos/assists/vvi.mp4";
//     videoSrcs.load(); // reload the video element with the new source
//   } );
// } );


//TODO1
// const videoSrcs = document.querySelectorAll(".videosrc");
// const videoSources = document.querySelectorAll(".videosource");
// const videoFallbackSource = "videos/assists/vvi.mp4";
// videoSources.forEach( videoSource => {
//   videoSource.addEventListener("error", function() {
    
//     // Prevent an infinite loop if the backup also fails
//     if (videoSource.src !== videoFallbackSource) {
//       console.log('Primary video failed. Switching to backup...');
//       videoSource.src = videoFallbackSource;
//       videoSrcs.load(); // Reload the video element with the new source
//     }

//   } );
// } );

//TODO2
// const video = document.getElementById('myVideo');
//   const primarySource = document.getElementById('primarySource');

//   // Listen for an error on the source element
//   primarySource.addEventListener('error', function() {
//     console.log('Primary video unavailable. Switching to backup source...');
    
//     // Replace the video source with the backup URL
//     video.src = 'https://backup-server.com';
    
//     // Load and play the new source
//     video.load();
//     video.play().catch(e => console.log('Autoplay prevented by browser:', e));
//   });

//TODO3
  // const videoo = document.getElementById('myVideo');
  // const source = document.getElementById('videoSource');
  // const backupUrl = 'https://backup-server.com';

  // // Listen for an error on the source tag
  // source.addEventListener('error', function() {
  //   // Prevent an infinite loop if the backup also fails
  //   if (source.src !== backupUrl) {
  //     console.log('Primary video failed. Switching to alternative source...');
  //     source.src = backupUrl;
  //     videoo.load(); // Reload the video element with the new source
  //     videoo.play(); // Optional: auto-play the backup
  //   }
  // });