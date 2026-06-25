import app from "./src/app.js";
import ConnectDB from "./src/database/database.js";
const port = 5600
import 'dotenv/config'

ConnectDB()



app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
})