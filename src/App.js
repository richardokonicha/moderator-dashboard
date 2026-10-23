import Dashboard from "./components/Dashboard/Dashboard";
import { ThemeProvider } from "@material-ui/styles";
import {  createMuiTheme } from "@material-ui/core";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const theme = createMuiTheme({
  palette: {
    type: "dark"
  }
});


function App() {
  return (
    <ThemeProvider theme={theme}>
      <Dashboard/>
    </ThemeProvider>

  );
}

export default App;
