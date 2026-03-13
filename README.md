# MusicX -- Browser-Based Music Player

A responsive web-based music player that plays locally hosted audio
files directly in the browser. The application allows users to browse
playlists, select songs, control playback, adjust volume, and track
progress through an interactive seek bar.

The player is implemented using vanilla JavaScript and the HTML5 Audio
API, with a responsive UI that adapts to mobile devices through a
mini-player interface.

------------------------------------------------------------------------

# Features

-   Playlist-based song organization
-   Dynamic song list rendering
-   Audio playback using the HTML5 Audio API
-   Play / Pause / Next / Previous controls
-   Interactive seek bar for time navigation
-   Volume control with mute toggle
-   Real-time playback progress display
-   Responsive layout for mobile devices
-   Mobile mini-player interface

------------------------------------------------------------------------

# Demo

[MusicX](https://music-player-3982.netlify.app)

------------------------------------------------------------------------

# Tech Stack

-   HTML
-   CSS
-   JavaScript (Vanilla JS)
-   HTML5 Audio API

------------------------------------------------------------------------

# Project Structure

    MusicX 
    │ 
    ├── index.html 
    ├── style.css 
    ├── utility.css 
    ├── script.js 
    │
    ├── assets/ 
    │ ├── icons 
    │ └── images 
    │ └── songs/ 
          ├── English 
          ├── Hindi
          └── All Songs

------------------------------------------------------------------------

# How It Works

1.  Playlists are defined in a JavaScript object.
2.  Songs are dynamically rendered into the UI.
3.  When a user selects a song, the application loads it into an Audio
    instance.
4.  Event listeners track playback progress and update the seek bar and
    time display.
5.  Controls allow users to play, pause, skip tracks, adjust volume, and
    seek through the track.

------------------------------------------------------------------------

# Running the Project Locally

1.  Clone the repository

        git clone https://github.com/your-username/musicx.git

2.  Navigate into the project folder

        cd musicx

3.  Open index.html in your browser.

        No additional dependencies or build tools are required.

------------------------------------------------------------------------

# Future Improvements

-   Song search functionality
-   Drag-based seek bar
-   Shuffle and repeat playback modes
-   Dynamic playlist loading from JSON
-   Automatic extraction of audio metadata
-   Favorites playlist with persistent storage

------------------------------------------------------------------------

# Key Concepts Demonstrated

-   DOM manipulation
-   Event-driven programming
-   Browser Audio API usage
-   Responsive UI design
-   State handling in JavaScript
-   Dynamic rendering of UI components

------------------------------------------------------------------------

# License

This project is for educational and personal use.
