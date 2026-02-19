import { Request, Response} from "express"
import express from "express"
import shipmentRoutes from './routes/shipment.routes'

const app = express()
app.use(express.json())

app.use('/api', shipmentRoutes)

export default app;