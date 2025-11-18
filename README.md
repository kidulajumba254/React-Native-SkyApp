A simple Expo React Native app that demonstrates sign-up and flight search using the Sky-Scrapper RapidAPI endpoint.


## How to run
1. Ensure Node.js is available and Expo CLI installed.
2. Create a new folder and place files exactly as in this repo structure.
3. Run `npm install`.
4. Edit `src/api/skyScrapper.js` and replace `<YOUR_RAPIDAPI_KEY>` with your RapidAPI key for `apiheya/api/sky-scrapper`.
5. Run `npx expo start` and open on your phone (Expo Go) or emulator.


## Notes
- Auth is local using AsyncStorage for speed (suitable for assessment/demo).
- Sky-Scrapper API responses vary. The app attempts to be defensive — it maps `results`, arrays, and `data`. If you get odd output, check the response shape in logs and adapt `SearchResultsScreen` or `skyScrapper.js`.



```