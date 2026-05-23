import { Card } from "antd"

const InformationCard =()=>{
    return(
         <Card
            style={{
              marginTop: '24px',
              backgroundColor: '#e6f7ff',
              borderLeft: '4px solid #1890ff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            <h4 style={{ color: '#1890ff', marginBottom: '12px' }}>
              📋 Instructions for Dataset Registration
            </h4>
            <ul style={{ lineHeight: '1.8', color: '#666', fontSize: '14px' }}>
              <li>All fields marked as required must be filled before submission</li>
              <li>Use clear, descriptive titles and descriptions</li>
              <li>Select multiple data formats if your dataset is available in different formats</li>
              <li>Tags help users find your dataset - use relevant keywords</li>
              <li>
                Choose an appropriate classification level (Public, Restricted, or Confidential)
              </li>
              <li>After successful registration, you can register another dataset</li>
            </ul>
          </Card>
    )
}
export default InformationCard;