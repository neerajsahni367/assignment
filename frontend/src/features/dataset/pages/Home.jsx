import {
  Button,
  Card,
  Col,
  Divider,
  Row,
  Typography,
  Space,
} from "antd";

import { ArrowRightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Paragraph } = Typography;

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        background: "#f5f5f5",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: 800,
          borderRadius: 12,
        }}
      >
        <Row justify="center">
          <Col xs={24}>
            <Space
              direction="vertical"
              size="large"
              style={{
                width: "100%",
                textAlign: "center",
              }}
            >
              <div>
                <Title level={2}>
                  State Data Authority (SDA) of Uttar Pradesh
                </Title>

                <Paragraph
                  style={{
                    fontSize: 16,
                    maxWidth: 650,
                    margin: "0 auto",
                  }}
                >
                  Welcome to the Metadata Registry Platform
                   a central catalogue that enables all
                   UP government departments to register,
                   discover, and govern their data assets in line
                   with the state's Vision 2030 and the DPDP Act.
                </Paragraph>
              </div>

              <Divider />

              <Row justify="center" gutter={[16, 16]}>
                <Col>
                  <Button
                    type="primary"
                    size="large"
                    icon={<ArrowRightOutlined />}
                    onClick={() => navigate("/datasets")}
                  >
                    View Datasets
                  </Button>
                </Col>

                <Col>
                  <Button
                    size="large"
                    icon={<ArrowRightOutlined />}
                    onClick={() =>
                      navigate("/create-dataset")
                    }
                  >
                    Create Dataset
                  </Button>
                </Col>
              </Row>
            </Space>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default Home;