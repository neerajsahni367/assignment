import { Route, Routes } from "react-router-dom"
import DatasetCreateForm from "../pages/DatasetCreateForm"
import DatasetViewById from "../pages/DatasetViewById"
import DatasetList from "../pages/DatasetList"
import Home from "../pages/Home"


const DataSetRoutes=()=>{
    return(
 <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/datasets" element={<DatasetList />} />
    <Route path="/dataset/:id" element={<DatasetViewById />} />
     <Route path="/create-dataset" element={ <DatasetCreateForm />} />
  </Routes>
    )
}

export default DataSetRoutes;