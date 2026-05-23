const { get } = require("../routes/dataset.routes")
const dataset = require("../../data/seed_datasets.json");
const { generateUniqueId } = require("../utils/helper");


const getDatasets = (req, res) =>{
    try{
        const { sector,classification, status, search} = req.query;
        let filteredData = dataset;
        if(sector) {
            filteredData = filteredData.filter((item)=> item.sector.toLowerCase() === sector.toLowerCase());
        }
        if(classification) {
            filteredData = filteredData.filter((item)=> item.classification.toLowerCase() === classification.toLowerCase());
        }
        if(status) {
            filteredData = filteredData.filter((item)=> item.status.toLowerCase() === status.toLowerCase());
        }
        if(search) {
            filteredData = filteredData.filter((item)=> item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase()));
        }
        res.status(200).json({message: "Datasets retrieved successfully", data: filteredData});
    }catch(error){
        res.status(500).json({message: 'Error fetching dataset', error: error.message});
    }
}

const getDatasetById = (req, res)=>{
    try{
        const  id = req.params.id;
        if(!id) {
            return res.status(404).json({message:"Id is required"})
        }

        const datasetById = dataset.find((item)=> item.id === id );
        if(!datasetById) {
            return res.status(404).json({message:"Dataset not found"})
        }
        return res.status(200).json({message:"Data Retrieve successfully", data: datasetById});


    }catch(error){
        res.status(500).json({message: 'Error fetching dataset by id', error: error.message});
    }
}

const createDataset = (req, res) => {
    try {
        const { title, department, sector, formats, update_frequency, coverage, description, classification, tags } = req.body;
        if(!title || !department || !sector || !formats || !update_frequency || !description || !classification) {
            return res.status(400).json({message: "All fields are required"});
        }
        
        const newDataset = {
            id: generateUniqueId(department , dataset),
            title,
            department,
            sector,
            formats,
            update_frequency,
            coverage: coverage || "State",
            description,
            classification,
            tags: tags || [],
            last_updated: new Date().toISOString().split('T')[0],
            status: "Registered",
            record_count: 0
        };
        
        dataset.push(newDataset);
        res.status(201).json({message: "Dataset created successfully", data: newDataset});
    }catch(error){
        res.status(500).json({message: 'Error creating dataset', error: error.message});
    }
}

const getSectors= (req, res) => {
    const sectors= [...new Set(dataset.map(item=> item.sector))]
    res.status(200).json({message: "Sectors retrieved successfully", data: sectors});
}

const getDepartments = (req, res)=>{
    const departments = [...new Set(dataset.map(item=> item.department))]
    res.status(200).json({message: "Departments retrieved successfully", data: departments});
}


module.exports = {
    getDatasets,
    getDatasetById,
    createDataset,
    getSectors,
    getDepartments
}