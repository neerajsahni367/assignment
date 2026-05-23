
const pickAbbreviation = (text) => {
    let abbreviation = {
        "Revenue Department": "REV",
        "Basic Education Department": "EDU",
        "Health Department": "HEA",
        "Agriculture Department": "AGR",
        "Public Works Department": "PWD",
        "Urban Development Department": "URB",
        "Rural Development Department": "LAB",
        "Energy Department": "POW",
        "Women and Child Development": "WOM",
        "Finance Department": "FIN",
        "Home Department": "POL",
        "Jal Shakti Department": "WAT",
        "Social Welfare Department": "SOC",
        "Environment Department": "ENV",
        "Irrigation Department": "IRR",
    };

    if (!text) return "GEN";
    return abbreviation[text] || text.substring(0, 3).toUpperCase();
};

 export const generateUniqueId = (department, dataset) => {
    const stateCode = "UP";
    const departmentCode = pickAbbreviation(department);
    const nextNumber = (dataset.length + 1).toString().padStart(3, "0");
    return `${stateCode}-${departmentCode}-${nextNumber}`;
};

