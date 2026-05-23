import { Badge, Card, Space, Tag, Typography } from "antd"
import { useNavigate } from "react-router-dom"

const { Text } = Typography;

export const ListingCard = (item) => {
    const navigate = useNavigate();
    return (
          <Card
                  hoverable
                  onClick={() => navigate(`/dataset/${item._id || item.id || item.dataset_id || ""}`)}
                  title={<div style={{ display: "flex", flexDirection: "column" }}><b style={{fontSize:14}}>{item.title}</b></div>}
                >
                  <Space direction="vertical" style={{ width: "100%" }}>
                    <div>
                      <Text type="secondary">{item.department}</Text>
                    </div>
                    <div>
                      <Tag color="blue">{item.sector}</Tag>
                      {(item.formats || []).map((f) => (
                        <Tag key={f}>{f}</Tag>
                      ))}
                    </div>
                    <div>
                      <Text>Last updated: {item.last_updated || item.updatedAt || item.updated_at || "—"}</Text>
                    </div>
                    <div>
                      <Tag color={item.classification === "Public" ? "green" : item.classification === "Restricted" ? "orange" : "red"}>{item.classification}</Tag>
                      <Badge status={item.status === "Active" ? "success" : "default"} text={item.status || ""} />
                    </div>
                  </Space>
                </Card>
    )
}