import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";

export default function SearchBox() {
  return (
    <div className="SearchBox">
      <h1>Search For The Weather</h1>
     <form action="">
         <TextField id="city" label="City Name" variant="outlined" required />
      <br />
      <br />
      <Button variant="contained" type="submit">
        Search
      </Button>
     </form>
    </div>
  );
}
