import React, { useEffect, useState } from "react";
import { Table, Button, message, Space } from "antd";
import { useNavigate } from "react-router-dom";
import { getForms, deleteForm } from "../services/api";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchForms = async () => {
    setLoading(true);
    try {
      const res = await getForms();
      setForms(res.data.data);
    } catch (err) {
      message.error("Failed to load forms");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteForm(id);
      message.success("Form deleted");
      fetchForms();
    } catch {
      message.error("Failed to delete form");
    }
  };

  const columns = [
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Description", dataIndex: "description", key: "description" },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <Button onClick={() => navigate(`/edit/${record._id}`)}>Edit</Button>
          <Button onClick={() => navigate(`/form/${record._id}`)}>Fill</Button>
          <Button danger onClick={() => handleDelete(record._id)}>Delete</Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 30 }}>
      <h1 style={{ marginBottom: 20 }}>Forms</h1>
      <Button
        type="primary"
        style={{ marginBottom: 20 }}
        onClick={() => navigate("/create")}
      >
        Create New Form
      </Button>
      <Table
        dataSource={forms}
        columns={columns}
        rowKey="_id"
        loading={loading}
      />
    </div>
  );
};

export default Home;
