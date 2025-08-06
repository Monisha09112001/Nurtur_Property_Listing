// PropertyDetails.jsx
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Row, Col, Typography, Card, Divider, Button } from "antd";
import styles from "./PropertyDetail.module.css";
import { HeartOutlined, ShareAltOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { UpdateFilterData } from "../../Store/Reducers/CartReducer";

const { Title, Text, Paragraph } = Typography;

const PropertyDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const property = location.state?.property;
  const dispatch = useDispatch();

  console.log(location.state, "location");

  useEffect(() => {
    dispatch(UpdateFilterData(location.state));
  }, []);

  if (!property) {
    return (
      <div style={{ padding: 24 }}>
        <Text type="danger">
          No property data found. Go back to search page.
        </Text>
        <br />
        <Button onClick={() => navigate("/searchresult")} type="link">
          Back to Search
        </Button>
      </div>
    );
  }

  const { attributes } = property;

  return (
    <div className={styles.property_detail_container}>
      <div className={styles.content}>
        <Row gutter={[32, 32]}>
          <Col xs={24} md={14}>
            <img
              className={styles.main_image}
              src={
                attributes?.images?.[0]?.srcUrl ||
                "https://via.placeholder.com/800x400"
              }
              alt="Main"
            />

            <div className={styles.sub_images}>
              <img
                src={
                  attributes?.images?.[1]?.srcUrl ||
                  "https://via.placeholder.com/380x200"
                }
                alt="sub1"
              />
              <img
                src={
                  attributes?.images?.[2]?.srcUrl ||
                  "https://via.placeholder.com/380x200"
                }
                alt="sub2"
              />
            </div>
          </Col>

          <Col xs={24} md={10}>
            <div className={styles.iconOverlay}>
              <HeartOutlined className={styles.icon} />
              <ShareAltOutlined className={styles.icon} />
            </div>
            <Divider />

            <Title level={3} className={styles.price}>
              €{attributes?.price || "2,200,000"}{" "}
              <span className={styles.meta}>
                | {attributes.bedroom} bed | 58 sqm
              </span>
            </Title>
            <Paragraph className={styles.subtitle}>
              {attributes?.title}
            </Paragraph>
            <a href="#" className={styles.contact_us}>
              Please contact us
            </a>
            <Button block className={styles.contact_btn}>
              CONTACT AGENT
            </Button>

            <div className={styles.features}>
              <h3>FACTS & FEATURES</h3>
              <Divider />

              <div className={styles.featureRow}>
                <span className={styles.featureLabel}>Neighbourhood:</span>
                <span className={styles.featureValue}>Fontvieille</span>
              </div>
              <div className={styles.featureRow}>
                <span className={styles.featureLabel}>Price per sqm:</span>
                <span className={styles.featureValue}>€37,931</span>
              </div>
              <div className={styles.featureRow}>
                <span className={styles.featureLabel}>Brochure:</span>
                <span className={styles.featureValue}>
                  <a href="#">Download Brochure</a>
                </span>
              </div>
              <div className={styles.featureRow}>
                <span className={styles.featureLabel}>Floor plan:</span>
                <span className={styles.featureValue}>
                  <a href="#">View Floorplan</a>
                </span>
              </div>
            </div>

            <Paragraph className={styles.description}>
              {attributes?.description}
            </Paragraph>

            <div className={styles.agent_card}>
              <img src="https://via.placeholder.com/60" alt="Agent" />
              <div>
                <Text strong>Reka Demeter</Text>
                <br />
                <Text>Real Estate Broker</Text>
                <br />
                <Text>+377 93 25 86 66</Text>
              </div>
              <Button>Email</Button>
            </div>

            <div className={styles.map}>Map</div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default PropertyDetails;
