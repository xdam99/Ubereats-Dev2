import express from 'express';
import { AdminRoute, RestaurantRoute } from './routes/index';
import { jsonApiResponseMiddleware } from './middlewares/index';
import "dotenv/config";

const ENVPORT = process.env.ENV_PORT || 8000;


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(jsonApiResponseMiddleware)

app.use('/admin', AdminRoute);
app.use("/restaurant", RestaurantRoute);

app.listen(ENVPORT, () => {
    console.log('Server is running at http://localhost:' + ENVPORT);
});