import React, { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  Select,
  InputNumber,
  Divider,
  Spin,
} from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./SearchResult.module.css";
import { useDispatch, useSelector } from "react-redux";
import { UpdateFilterData } from "../../Store/Reducers/CartReducer";

const { Title, Text } = Typography;
const { Option } = Select;

const SearchResult = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [filterdData, setFilteredData] = useState([]);
  const dispatch = useDispatch();

  const [filters, setFilters] = useState({
    bedroomFilter: null,
    neighbourhoodFilter: null,
    minPrice: null,
    maxPrice: null,
    sortBy: null,
  });
  const isAnyFilterApplied = Object.values(filters).some(
    (value) => value !== null && value !== undefined
  );
  const FilterAppliedData = useSelector((state) => state?.cart?.filterdata);

  console.log(FilterAppliedData, "filters");

  useEffect(() => {
    console.log(FilterAppliedData, "FilterAppliedData");

    if (!FilterAppliedData?.isfilter) {
      ListProperties();
    } else {
      setFilteredData(FilterAppliedData?.filterdData);
      setFilters(FilterAppliedData?.filters);
      dispatch(UpdateFilterData({ isfilter: false }));
    }
  }, [FilterAppliedData]);

  useEffect(() => {
    console.log(":filters");
    filterData();
  }, [filters]);

  const ListProperties = () => {
    fetch("https://mira-strapi-dev.q.starberry.com/api/properties/?_limit=50")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data?.data || []);
        setFilteredData(data?.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  console.log(isAnyFilterApplied, "isAnyFilterApplied");

  const handleCardClick = (property) => {
    navigate("/propertylist", {
      state: {
        property: property,
        filters: filters,
        filterData: filterdData,
        isfilter: isAnyFilterApplied,
      },
    });
  };

  const filterData = () => {
    let filteredProperties = [...properties];

    if (filters?.bedroomFilter) {
      filteredProperties = filteredProperties.filter((item) => {
        const bedrooms = item.attributes.bedroom || 0;
        if (filters?.bedroomFilter === "3") return bedrooms >= 3;
        return bedrooms === parseInt(filters?.bedroomFilter);
      });
    }

    if (filters?.neighbourhoodFilter) {
      filteredProperties = filteredProperties.filter(
        (item) =>
          item.attributes.neighbourhood?.toLowerCase() ===
          filters?.neighbourhoodFilter.toLowerCase()
      );
    }

    if (filters?.minPrice) {
      filteredProperties = filteredProperties.filter(
        (item) => parseInt(item.attributes.price) >= filters?.minPrice
      );
    }

    if (filters?.maxPrice) {
      filteredProperties = filteredProperties.filter(
        (item) => parseInt(item.attributes.price) <= filters?.maxPrice
      );
    }

    if (filters?.sortBy === "price_asc") {
      filteredProperties.sort(
        (a, b) => parseInt(a.attributes.price) - parseInt(b.attributes.price)
      );
    } else if (filters?.sortBy === "price_desc") {
      filteredProperties.sort(
        (a, b) => parseInt(b.attributes.price) - parseInt(a.attributes.price)
      );
    }

    console.log(filters, filteredProperties, "filteredProperties");

    setFilteredData(filteredProperties);
  };

  return (
    <div className={styles.search_container}>
      <Title level={2} style={{ textAlign: "center", marginBottom: 30 }}>
        Property for Sales
      </Title>

      <div className={styles.filters}>
        <Select
          placeholder="Bedrooms"
          style={{ width: 150 }}
          allowClear
          onChange={(value) => setFilters({ ...filters, bedroomFilter: value })}
        >
          <Option value="1">1</Option>
          <Option value="2">2</Option>
          <Option value="3">3+</Option>
        </Select>

        <Select
          placeholder="Neighbourhood"
          style={{ width: 200 }}
          allowClear
          onChange={(value) =>
            setFilters({ ...filters, neighbourhoodFilter: value })
          }
        >
          <Option value="Fontvieille">Fontvieille</Option>
          <Option value="Monte Carlo">Monte Carlo</Option>
        </Select>

        <InputNumber
          placeholder="Min Price"
          min={0}
          style={{ width: 120 }}
          onChange={(value) => setFilters({ ...filters, minPrice: value })}
        />

        <InputNumber
          placeholder="Max Price"
          min={0}
          style={{ width: 120 }}
          onChange={(value) => setFilters({ ...filters, maxPrice: value })}
        />

        <Select
          placeholder="Sort By"
          style={{ width: 150 }}
          allowClear
          onChange={(value) => setFilters({ ...filters, sortBy: value })}
        >
          <Option value="price_asc">Price: Low to High</Option>
          <Option value="price_desc">Price: High to Low</Option>
        </Select>
      </div>

      <Divider />

      {loading ? (
        <Spin size="large" />
      ) : (
        <>
          <Text strong style={{ display: "flex", justifyContent: "flex-end" }}>
            {filterdData.length} Results
          </Text>
          <Row gutter={[24, 24]} style={{ marginTop: 20 }}>
            {filterdData.map((item) => (
              <Col
                key={item.id}
                xs={24}
                sm={12}
                md={8}
                lg={6}
                onClick={() => handleCardClick(item)}
              >
                <Card
                  hoverable
                  cover={
                    <img
                      alt="property"
                      src={item.attributes.images?.[0]?.srcUrl}
                      style={{ height: 200, objectFit: "cover" }}
                    />
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexDirection: "column",
                    }}
                  >
                    <Title level={5}>
                      {item.attributes.title || "LE BOTTICELLI"}
                    </Title>
                    <Text type="secondary">
                      {item.attributes.subtitle ||
                        "1 bedroom apartment for sale"}
                    </Text>
                    <br />
                    <Text strong style={{ fontSize: 16 }}>
                      {item.attributes.price || "2,200,000"} €
                    </Text>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}
    </div>
  );
};

export default SearchResult;
