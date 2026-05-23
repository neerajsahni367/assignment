const express= require("express");
const routes = express.Router();
const datasetController = require("../controller/dataset.controller");

routes.get('/datasets', datasetController.getDatasets);
routes.get("/datasets/:id", datasetController.getDatasetById);
routes.post("/datasets", datasetController.createDataset);
routes.get("/sectors", datasetController.getSectors);
routes.get("/departments", datasetController.getDepartments);

module.exports = routes;