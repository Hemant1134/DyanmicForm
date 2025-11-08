import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Table, message, Spin } from "antd";
import { getSubmissions } from "../services/api";

const FormSubmissions: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSubmissions = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await getSubmissions(id);
      setSubmissions(res.data.data);
    } catch {
      message.error("Failed to load submissions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, [id]);

  if (loading) return <Spin tip="Loading..." style={{ marginTop: 50 }} />;

  const columns = submissions[0]
    ? Object.keys(submissions[0].answer).map((key) => ({
        title: key,
        dataIndex: ["answer", key],
        key,
      }))
    : [];

  return (
    <div style={{ padding: 30 }}>
      <h2>Form Submissions</h2>
      <Table dataSource={submissions} columns={columns} rowKey="_id" />
    </div>
  );
};

export default FormSubmissions;
