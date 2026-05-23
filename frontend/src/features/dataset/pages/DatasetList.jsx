import  {  useState, useMemo, useEffect } from "react";
import { Input, Select,  Row, Col, List,  Typography, Spin, Empty } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useSector } from "../hooks/useSector";
import {  ListingCard } from "../../../components/ListingCards";
import { useFilteredDatasets } from "../hooks/useFilteredDatasets";

const { Text } = Typography;

const DatasetList = () => {
  
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState(null);
  const [classification, setClassification] = useState(null);
  

  const {loading,  datasets, refetch} = useFilteredDatasets();
  const {sectors } = useSector();

useEffect(() => {
  refetch();
}, [search, sector, classification, refetch]);

  const filtered = useMemo(
    () =>
      datasets.filter((d) => {
        const q = (search || "").trim().toLowerCase();
        if (q) {
          if (!((d.title || "").toLowerCase().includes(q) || (d.description || "").toLowerCase().includes(q))) return false;
        }
        if (sector && d.sector !== sector) return false;
        if (classification && d.classification !== classification) return false;
        return true;
      }),
    [datasets, search, sector, classification]
  );


  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 16 }}>
        <Col xs={24} md={8}>
          <Input
            placeholder="Search title or description"
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={12} md={6}>
          <Select
            placeholder="Sector"
            style={{ width: "100%" }}
            allowClear
            value={sector}
            onChange={(v) => setSector(v)}
            options={sectors.map((s) => ({ label: s.label, value: s.value }))}
          />
        </Col>
        <Col xs={12} md={6}>
          <Select
            placeholder="Classification"
            style={{ width: "100%" }}
            allowClear
            value={classification}
            onChange={(v) => setClassification(v)}
            options={
              [
                { label: "Public", value: "Public" },
                { label: "Restricted", value: "Restricted" },
                { label: "Confidential", value: "Confidential" },
              ]
            }
          />
        </Col>
        <Col xs={24} md={4}>
          <Text strong>{filtered.length} datasets</Text>
        </Col>
      </Row>

      <Spin spinning={loading}>
        {filtered.length === 0 ? (
          <Empty description="No datasets match" />
        ) : (
          <List
            grid={{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 3, xl: 4 }}
            dataSource={filtered}
            renderItem={(item) => (
              <List.Item>
                <ListingCard {...item} />
              </List.Item>
            )}
          />
        )}
      </Spin>
    </div>
  );
};

export default DatasetList;
