import app from './app.js';
import dotenv from 'dotenv';
import db from './models/index.js'
dotenv.config();

try {
    await db.sequelize.authenticate();
    console.log('MySql connected successfully');
    await db.sequelize.sync({force:true}); // only for development, for production, use sequelize:migration
    console.log("Tables are synced")
}
catch (err) {
    console.error(`unable to connect database: ${err}`);
    process.exit(1);

}


const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
