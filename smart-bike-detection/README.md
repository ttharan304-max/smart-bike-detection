# Smart Bike Detection

An educational smart-mobility dashboard simulating a bicycle detection point in a cycle lane.

## Run

Open `index.html` in a browser. No dependencies are required. Alternatively run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Demonstration

1. Choose bicycle, pedestrian or no object.
2. Set the simulated distance.
3. Run a scan or start continuous scans at two-second intervals.
4. Review the status, counters and latest 30 scan events.

The example reports a bicycle when the selected object is a bicycle and its distance is at most 150 cm. Each qualifying scan increments the counter, so continuous scans can count the same bicycle repeatedly.

## Physical prototype concept

A classroom prototype can combine a microcontroller and a low-voltage distance sensor with an independently validated object classifier. A distance sensor alone cannot reliably distinguish bicycles from pedestrians. Calibrate the sensor and validate classifications against labeled examples before using results. Use a tabletop setup with adult supervision.

## Files

- index.html — dashboard
- style.css — styling
- app.js — simulated detection and event log

This is a simulation. Object type is supplied by the user and no real sensor or classifier is connected.
