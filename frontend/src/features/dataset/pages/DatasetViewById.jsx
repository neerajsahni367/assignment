
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Spin, Row, Col, Tag, Descriptions, Button, Space, Typography, Divider, Badge, Empty } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useGetDatasetUserById } from '../hooks/useGetDatasetbyId';

const { Title } = Typography;

const DatasetViewById = () => {
  const { id } = useParams();
  const navigate = useNavigate();

const { loading , datasetUser: dataset } = useGetDatasetUserById(id);


  if (loading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }} />;
  if (!dataset) return <Empty style={{ marginTop: 50 }} description="Dataset not found" />;

  const classificationColor = {
    'Public': 'green',
    'Restricted': 'orange',
    'Confidential': 'red',
  };

  return (
    <div style={{ padding: 24 }}>
      <Button 
        type="text" 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate('/datasets')}
        style={{ marginBottom: 16 }}
      >
        Back to Datasets
      </Button>

      <Card>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <Title level={2} style={{ margin: 0 }}>{dataset.title}</Title>
            <Space wrap style={{ marginTop: 8 }}>
              <Tag color={classificationColor[dataset.classification] || 'blue'}>
                {dataset.classification}
              </Tag>
              <Badge 
                status={dataset.status === 'Active' || dataset.status === 'Registered' ? 'success' : 'default'} 
                text={dataset.status || 'Inactive'}
              />
            </Space>
          </Col>
        </Row>

        <Divider />

        <Descriptions column={{ xxl: 2, xl: 2, lg: 2, md: 2, sm: 1, xs: 1 }} bordered>
          <Descriptions.Item label="Department" span={1}>
            {dataset.department}
          </Descriptions.Item>
          <Descriptions.Item label="Sector" span={1}>
            {dataset.sector}
          </Descriptions.Item>

          <Descriptions.Item label="Description" span={2}>
            {dataset.description}
          </Descriptions.Item>

          <Descriptions.Item label="Data Formats" span={1}>
            <Space wrap>
              {(dataset.formats || []).map((f) => (
                <Tag key={f} color="blue">{f}</Tag>
              ))}
            </Space>
          </Descriptions.Item>

          <Descriptions.Item label="Update Frequency" span={1}>
            {dataset.update_frequency}
          </Descriptions.Item>

          <Descriptions.Item label="Coverage" span={1}>
            {dataset.coverage}
          </Descriptions.Item>

          <Descriptions.Item label="Record Count" span={1}>
            {dataset.record_count ? `${dataset.record_count.toLocaleString()}` : '—'}
          </Descriptions.Item>

          <Descriptions.Item label="Last Updated" span={1}>
            {dataset.last_updated || dataset.updatedAt || dataset.updated_at || '—'}
          </Descriptions.Item>

          {dataset.tags && dataset.tags.length > 0 && (
            <Descriptions.Item label="Tags" span={2}>
              <Space wrap>
                {dataset.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </Space>
            </Descriptions.Item>
          )}
        </Descriptions>

        <Divider />

      </Card>
    </div>
  );
};

export default DatasetViewById;