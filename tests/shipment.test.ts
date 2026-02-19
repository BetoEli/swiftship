import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app";
import type { CreateShipmentDTO } from "../src/types/shipment.types";

function generateValidShipment(): CreateShipmentDTO {
    return {
        sender: {
            name: "Frank Gallagher",
            email: "frank.gallagher@example.com",
            phone: "888-555-1234",
            address: {
                street: "123 Main Street",
                city: "New York",
                state: "NY",
                zip: "10001"
            }
        },
        recipient: {
            name: "Dwayne Johnson",
            email: "dwayne.johnson@example.com",
            phone: "777-555-5678",
            address: {
                street: "456 Elm Street",
                city: "Kansas City",
                state: "MO",
                zip: "60601"
            }
        },
        package: {
            weight: 10,
            dimensions: {
                length: 12,
                width: 8,
                height: 6
            },
            description: "Plans for world domination"
        },
        options: {
            priority: "standard",
            signature: false,
            insurance: {
                required: false
            },
            fragile: false
        }
    };
}

describe("Shipment E2E Tests", () => {
    describe("Happy Path Tests", () => {
        it("should create a shipment with valid data", async () => {
            const validShipment = generateValidShipment();
            const response = await request(app)
                .post("/api/shipments")
                .send(validShipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe("Shipment created successfully");
            expect(response.body.data.trackingNumber).toBeDefined();
            expect(response.body.data.estimatedDelivery).toBeDefined();
        });

        it("should create a shipment with express priority", async () => {
            const shipment = generateValidShipment();
            shipment.options.priority = "express";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        it("should create a shipment with overnight priority", async () => {
            const shipment = generateValidShipment();
            shipment.options.priority = "overnight";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        it("should create a shipment with signature required", async () => {
            const shipment = generateValidShipment();
            shipment.options.signature = true;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        it("should create a shipment with insurance", async () => {
            const shipment = generateValidShipment();
            shipment.options.insurance.required = true;
            shipment.options.insurance.value = 5000;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        it("should create a fragile shipment", async () => {
            const shipment = generateValidShipment();
            shipment.options.fragile = true;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        it("should create a shipment with special instructions", async () => {
            const shipment = generateValidShipment();
            shipment.options.specialInstructions = "Please handle with care";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        it("should create a shipment with maximum weight", async () => {
            const shipment = generateValidShipment();
            shipment.package.weight = 70;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        it("should create a shipment with maximum dimensions", async () => {
            const shipment = generateValidShipment();
            shipment.package.dimensions.length = 108;
            shipment.package.dimensions.width = 108;
            shipment.package.dimensions.height = 108;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });
    });

    describe("Sender Validation Tests", () => {
        it("should reject missing sender name", async () => {
            const shipment = generateValidShipment();
            shipment.sender.name = "";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
            expect(response.body.errors.some((e: any) => e.field.includes("sender.name"))).toBe(true);
        });

        it("should reject sender name shorter than 2 characters", async () => {
            const shipment = generateValidShipment();
            shipment.sender.name = "A";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject sender name longer than 100 characters", async () => {
            const shipment = generateValidShipment();
            shipment.sender.name = "A".repeat(101);

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid sender email", async () => {
            const shipment = generateValidShipment();
            shipment.sender.email = "invalid-email";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject missing sender email", async () => {
            const shipment = generateValidShipment();
            shipment.sender.email = "";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid sender phone format", async () => {
            const shipment = generateValidShipment();
            shipment.sender.phone = "1234567890";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject missing sender phone", async () => {
            const shipment = generateValidShipment();
            shipment.sender.phone = "";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid sender street address (too short)", async () => {
            const shipment = generateValidShipment();
            shipment.sender.address.street = "123";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject sender city shorter than 2 characters", async () => {
            const shipment = generateValidShipment();
            shipment.sender.address.city = "A";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid sender state code", async () => {
            const shipment = generateValidShipment();
            shipment.sender.address.state = "AB1";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid sender zip code format", async () => {
            const shipment = generateValidShipment();
            shipment.sender.address.zip = "123";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });
    });

    describe("Recipient Validation Tests", () => {
        it("should reject missing recipient name", async () => {
            const shipment = generateValidShipment();
            shipment.recipient.name = "";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject recipient name shorter than 2 characters", async () => {
            const shipment = generateValidShipment();
            shipment.recipient.name = "Z";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid recipient email", async () => {
            const shipment = generateValidShipment();
            shipment.recipient.email = "not-an-email";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid recipient phone format", async () => {
            const shipment = generateValidShipment();
            shipment.recipient.phone = "555-12-4567";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject invalid recipient zip code", async () => {
            const shipment = generateValidShipment();
            shipment.recipient.address.zip = "ABCDE";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });
    });

    describe("Package Validation Tests", () => {
        it("should reject weight below minimum", async () => {
            const shipment = generateValidShipment();
            shipment.package.weight = 0;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject weight above maximum", async () => {
            const shipment = generateValidShipment();
            shipment.package.weight = 71;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject dimension length below minimum", async () => {
            const shipment = generateValidShipment();
            shipment.package.dimensions.length = 0;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject dimension length above maximum", async () => {
            const shipment = generateValidShipment();
            shipment.package.dimensions.length = 109;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject dimension width below minimum", async () => {
            const shipment = generateValidShipment();
            shipment.package.dimensions.width = 0;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject dimension height above maximum", async () => {
            const shipment = generateValidShipment();
            shipment.package.dimensions.height = 150;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject description shorter than 3 characters", async () => {
            const shipment = generateValidShipment();
            shipment.package.description = "ab";

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject description longer than 500 characters", async () => {
            const shipment = generateValidShipment();
            shipment.package.description = "a".repeat(501);

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });
    });

    describe("Options Validation Tests", () => {
        it("should reject invalid priority value", async () => {
            const shipment = generateValidShipment();
            shipment.options.priority = "super-fast" as any;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject non-boolean signature value", async () => {
            const shipment = generateValidShipment();
            shipment.options.signature = "true" as any;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject non-boolean insurance required value", async () => {
            const shipment = generateValidShipment();
            shipment.options.insurance.required = "yes" as any;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject insurance value below minimum", async () => {
            const shipment = generateValidShipment();
            shipment.options.insurance.required = true;
            shipment.options.insurance.value = 0;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject insurance value above maximum", async () => {
            const shipment = generateValidShipment();
            shipment.options.insurance.required = true;
            shipment.options.insurance.value = 50001;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject non-boolean fragile value", async () => {
            const shipment = generateValidShipment();
            shipment.options.fragile = "true" as any;

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });

        it("should reject special instructions longer than 300 characters", async () => {
            const shipment = generateValidShipment();
            shipment.options.specialInstructions = "a".repeat(301);

            const response = await request(app)
                .post("/api/shipments")
                .send(shipment);

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });
    });
});