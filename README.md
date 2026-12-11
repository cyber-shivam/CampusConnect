CampusConnect — IIIT Lucknow


CampusConnect by CyberSquad is a centralized, responsive student information portal built for IIIT Lucknow using HTML5, CSS3, Bootstrap 5, and vanilla JavaScript. Designed to simplify campus life for freshers and current students, the portal organizes essential academic, residential, and extracurricular resources across seven dedicated pages:


* Home (index.html): Features a full-viewport hero banner, quick-access folder grid, JoSAA/CSAB admission help, and an interactive FAQ section.


* Freshers Corner (freshers.html): Provides the official reporting checklist, first-week onboarding steps, hostel essentials, campus gallery, and Google Maps directories for nearby hotels, hospitals, and markets.


* Academics (academics.html): Organizes semester-wise previous year question papers linked to Axios StudentHub alongside a searchable directory of IIIT Lucknow faculty contacts.


* Campus (campus.html): Showcases campus landmarks, gym timings, indoor/outdoor sports facilities, and local wildlife awareness.


* Clubs (life.html): Highlights Axios and its 8 technical wings, E-Cell, 9 cultural societies, and flagship campus fests like Equinox and Hack-o-Fiesta.


* Mess (mess.html): Displays the 7-day H1 Mess meal schedule and campus canteen options.


* Lost & Found (utilities.html): Enables real-time item reporting with optional photo previews, dark mode toggle, and persistent browser localStorage.
Team Members & Responsibilities
* Anshita & Nidhi — JavaScript & Lost and Found Page
* Dhruv & Aryan(Team Lead) — CSS & Design
* Jazib — Academic Page
* Nikil — Campus Page
* Hrishikesh — Clubs Page
* Ashwa — Mess Page
* Vedant — Freshers Corner
* Shivam — Everything Remaining (Home Page, Footer, etc.)




Extra Details : 
Features & Design Overview
CampusConnect is built around a warm, minimal bento-card design system crafted in custom CSS3 alongside Bootstrap 5.3.3. The visual aesthetic blends soft oatmeal and cream surfaces (#EAE3DC and #F7F3EF) with dusty mocha accents (#B58A7E), rounded 18-pixel corners, subtle elevation shadows, and smooth upward hover transitions. A global theme toggle in the sticky navigation bar switches seamlessly into a high-contrast dark espresso palette (#1E1A18 and #2A2421), using browser localStorage so the user's light or dark preference persists across all seven pages.


Responsiveness is handled through Bootstrap's 12-column grid, collapsible mobile navigation menu, and horizontal scroll wrappers for data-dense schedules like the weekly H1 Mess menu, semester-wise previous year papers, and the IIIT Lucknow faculty directory. Typography uses the rounded Google Font Nunito for clear visual hierarchy and readability across desktops and mobile devices.


Interactive client-side functionality elevates the portal beyond a static reference guide. On the Lost & Found board, students can submit lost or found items with optional image uploads processed via the browser's FileReader API, view uploaded photos in a themed Bootstrap modal, and remove resolved entries—all stored persistently in localStorage without requiring a backend server. Furthermore, gallery photos, campus snapshots, mess banners, and club logos across the site support click-to-expand modal previews. Quick-access folder tiles, direct Google Maps links for nearby hospitals, hotels, and markets, and curated links to Axios StudentHub ensure fast, intuitive navigation for incoming freshers and current students alike.
