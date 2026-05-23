
import {
  Form,
  Input,
  Select,
  Button,
  Card,
  Row,
  Col,
  message,
  Spin,
  Space,
  Divider,
} from 'antd';
import { SaveOutlined, ClearOutlined } from '@ant-design/icons';
import { useSector } from '../hooks/useSector';
import { useDepartment } from '../hooks/useDepartments';
import { useCreateDataset } from '../hooks/useCreateDataset';
import { CLASSIFICATION_OPTIONS, COVERAGE_OPTIONS, FORMAT_OPTIONS, FREQUENCY_OPTIONS } from '../constant/constant';
import InformationCard from '../../../components/InformationCard';


const DatasetCreateForm = () => {
  const [form] = Form.useForm();

  const { sectors, loading: sectorLoading } = useSector();
  const { departmentLoading: departmentLoading, departments } = useDepartment();

  const { createDatasetAPI , loading} = useCreateDataset();

const onFinish = async (values) => {
  try {
    await createDatasetAPI(values);

    form.resetFields();

    setTimeout(() => {
      message.info(
        'Form has been reset. Ready to register another dataset.'
      );
    }, 500);

  } catch (error) {
    console.error('Error submitting form:', error);
  }
};


  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const handleReset = () => {
    form.resetFields();
    message.info('Form has been reset');
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Row justify="center">
        <Col xs={24} sm={24} md={20} lg={18} xl={16}>
          <Card
            title={
              <div>
                <h2 style={{ margin: 0, color: '#1890ff' }}>Dataset Registration Form</h2>
                <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: '14px' }}>
                  Register a new dataset for the UP Government Data Portal
                </p>
              </div>
            }
            bordered={false}
            style={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              borderRadius: '8px',
            }}
          >
            <Spin spinning={loading}>
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                scrollToFirstError
              >
                {/* Title Field */}
                <Form.Item
                  label="Dataset Title"
                  name="title"
                  rules={[
                    { required: true, message: 'Please enter the dataset title' },
                    {
                      min: 5,
                      message: 'Title should be at least 5 characters',
                    },
                    {
                      max: 200,
                      message: 'Title should not exceed 200 characters',
                    },
                  ]}
                >
                  <Input
                    placeholder="e.g., Land Records – Bhulekh UP"
                    size="large"
                    allowClear
                  />
                </Form.Item>

                {/* Department and Sector Row */}
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Department"
                      name="department"
                      rules={[
                        { required: true, message: 'Please select a department' },
                      ]}
                    >
                      <Select
                        placeholder="Select your department"
                        size="large"
                        options={departments.map((s) => ({ label: s.label, value: s.value }))}
                        loading={departmentLoading}
                        showSearch
                        filterOption={(input, option) =>
                          (option?.label ?? '')
                            .toLowerCase()
                            .includes(input.toLowerCase())
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Sector"
                      name="sector"
                      rules={[{ required: true, message: 'Please select a sector' }]}
                    >
                      <Select
                        placeholder="Select a sector"
                        size="large"
                        options={sectors.map((s) => ({ label: s.label, value: s.value }))}
                        loading={sectorLoading}
                        showSearch
                        filterOption={(input, option) =>
                          (option?.label ?? '')
                            .toLowerCase()
                            .includes(input.toLowerCase())
                        }
                      />
                    </Form.Item>
                  </Col>
                </Row>

                {/* Data Formats */}
                <Form.Item
                  label="Data Formats"
                  name="formats"
                  rules={[
                    { required: true, message: 'Please select at least one data format' },
                  ]}
                >
                  <Select
                    mode="multiple"
                    placeholder="Select one or more formats (CSV, XLSX, JSON, etc.)"
                    size="large"
                    options={FORMAT_OPTIONS}
                  />
                </Form.Item>

                {/* Update Frequency and Coverage Row */}
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Update Frequency"
                      name="update_frequency"
                      rules={[
                        { required: true, message: 'Please select update frequency' },
                      ]}
                    >
                      <Select
                        placeholder="Select update frequency"
                        size="large"
                        options={FREQUENCY_OPTIONS}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Coverage Level"
                      name="coverage"
                      rules={[
                        { required: true, message: 'Please select coverage level' },
                      ]}
                    >
                      <Select
                        placeholder="Select coverage level"
                        size="large"
                        options={COVERAGE_OPTIONS}
                      />
                    </Form.Item>
                  </Col>
                </Row>

                {/* Description */}
                <Form.Item
                  label="Description"
                  name="description"
                  rules={[
                    { required: true, message: 'Please enter a description' },
                    {
                      min: 10,
                      message: 'Description should be at least 10 characters',
                    },
                    {
                      max: 1000,
                      message: 'Description should not exceed 1000 characters',
                    },
                  ]}
                >
                  <Input.TextArea
                    placeholder="Provide a detailed description of the dataset..."
                    rows={5}
                    allowClear
                    showCount
                    maxLength={1000}
                  />
                </Form.Item>

                {/* Classification */}
                <Form.Item
                  label="Classification"
                  name="classification"
                  rules={[
                    { required: true, message: 'Please select a classification' },
                  ]}
                >
                  <Select
                    placeholder="Select data classification level"
                    size="large"
                    options={CLASSIFICATION_OPTIONS}
                  />
                </Form.Item>

                {/* Tags */}
                <Form.Item
                  label="Tags (Optional)"
                  name="tags"
                  rules={[
                    {
                      max: 500,
                      message: 'Tags should not exceed 500 characters',
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter tags separated by commas (e.g., land, revenue, property)"
                    size="large"
                    allowClear
                  />
                </Form.Item>

                {/* Form Actions */}
                <Divider />
                <Space style={{ width: '100%', justifyContent: 'center', gap: '16px' }}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={loading}
                    icon={<SaveOutlined />}
                    style={{ minWidth: '120px' }}
                  >
                    Register Dataset
                  </Button>
                  <Button
                    size="large"
                    icon={<ClearOutlined />}
                    onClick={handleReset}
                    disabled={loading}
                    style={{ minWidth: '120px' }}
                  >
                    Reset Form
                  </Button>
                </Space>
              </Form>
            </Spin>
          </Card>

          {/* Info Section */}
         <InformationCard />
        </Col>
      </Row>
    </div>
  );
};

export default DatasetCreateForm;
