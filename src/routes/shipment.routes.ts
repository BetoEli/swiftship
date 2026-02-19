import { Router } from "express"
import { Request, Response} from "express"
import { StatusCodes } from "http-status-codes";
import { validate } from "../middleware/validate";
import { optionsValidation, senderValidation, recipientValidation, packageValidation } from "../validators/shipment.validators";
import { send } from "node:process";

const router = Router();

router.post('/shipments', senderValidation, recipientValidation, packageValidation, optionsValidation, validate, (req: Request, res: Response) => {
    res.status(StatusCodes.CREATED).json({
        success: true,
        message: "Shipment created successfully",
        data: {
            trackingNumber: "SWF-" + Date.now(),
            estimatedDelivery: req.body.priority === "overnight" ? new Date(Date.now() + 24 * 60 * 60 * 1000) : 
                               req.body.priority === "standard" ? new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) : 
                               req.body.priority === "express" ? new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) : 
                               new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            sender: req.body.sender,
            recipient: req.body.recipient,
            package: req.body.package,
            options: req.body.options
        }
    })
})



export default router;