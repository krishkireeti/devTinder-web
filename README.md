# DevTinder

- Created a Vite + React application
- Remove unnecessary code, files and create a Hello World app
- Install TailwindCSS
- Install Daisy UI
- Add NavBar component to App.jsx
- Create a NavBar seperate Component file
- Install react router dom
- Create BrowserRouter > Routes > Route= /Body > RouteChildren
- Create an Outlet in your Body Component
- Create a footer
- Create a Login page
- Install axios
- CORS - install cors in backend => add middleware to cors with configurations: origin, credentials: true
- Whenever you're making API call so pass axios => { withCredentials: true }
- Install Redux Toolkit - https://redux.js.org/tutorials/quick-start
- Install react-redux + @reduxjs/toolkit => configureStore => Provider => createSlice => add reducer to store
- Add redux devtools in chrome
- Login and see if your data is coming properly in the store
- NavBar should update as soon as user logs in
- Refactor our code to add constants file + create a components folder
- You should not be able to access other routes without login
- If token is not present, redirect user to login page
- Logout Feature
- Get the feed and add the feed in the stores
- Build the user card on feed


Body
  NavBar
  Route=/  => Feed
  Route=/login => login
  Route=/connections => Connections
  Route=/profile => profile