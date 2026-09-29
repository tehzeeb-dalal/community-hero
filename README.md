**FixIt — Community Issue Reporting App
**

I built this for the Vibe2Ship Hackathon (Coding Ninjas x Google for Developers) in about a week as a solo project. It's a civic platform where people can report local problems in their area; things like potholes, water leaks, broken streetlights, or anything that needs municipal attention.

## The idea

Most people have no real way to report a problem in their neighborhood and actually track what happens to it. You might call a helpline, get put on hold, and never hear back. I wanted to build something where a citizen could just open an app, describe what they see, drop a pin, and have it actually go somewhere — with AI doing the heavy lifting of figuring out how serious it is and what needs to happen.

## How it works

When you submit a report, Gemini AI reads the description and generates a full engineer-style assessment. It figures out the category (roads, water, lighting, public safety etc.), assigns a priority level (Low to Critical), and writes out a structural analysis and recommended action — the kind of thing you'd normally wait days for a municipal engineer to produce. The report then shows up as a pin on the city map, color-coded by priority, and anyone can track its status as it moves from Received to Dispatched to Resolved.

## Features

- Report submission with photo upload and location pinpointing (auto-detect or manual)
- Gemini AI categorization, priority scoring, and autonomous engineer assessment
- Interactive Leaflet map with color-coded issue markers (Critical / High / Medium / Low)
- Live ticket dashboard with filters by category, priority, and status
- Status tracking system (Received → Under Review → Dispatched → Resolved)
- Quick demo presets for common issue types

## Tech used

- HTML, CSS, vanilla JavaScript
- Gemini AI via Google AI Studio
- Leaflet.js for the map
- Deployed on Google Cloud Run

## Live app

https://fixit-388369419721.asia-southeast1.run.app

## Hackathon

Vibe2Ship — Coding Ninjas x Google for Developers  
Problem Statement: Community Hero - Hyperlocal Problem Solver
