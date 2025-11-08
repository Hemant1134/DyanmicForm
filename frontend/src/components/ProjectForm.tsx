import React from "react";
import { Card, Button, Space, Popconfirm } from "antd";
import { useNavigate } from "react-router-dom";
import type { Field } from "./DynamicFieldForm";

interface Props {
  form: { _id: string; title: string; description: string; fields: Field[] };
  onDelete: (id: string) => void;
}

const ProjectForm: React.FC<Props> = ({ form, onDelete }) => {
  const navigate = useNavigate();
  return (
    <Card
      title={form.title}
      extra={
        <Space>
          <Button type="link" onClick={() => navigate(`/edit/${form._id}`)}>Edit</Button>
          <Popconfirm title="Delete?" onConfirm={() => onDelete(form._id)}>
            <Button type="link" danger>Delete</Button>
          </Popconfirm>
        </Space>
      }
      style={{ marginBottom: 16 }}
    >
      <p>{form.description}</p>
      <Space>
        <Button type="primary" onClick={() => navigate(`/form/${form._id}`)}>Fill Form</Button>
        <Button onClick={() => navigate(`/submissions/${form._id}`)}>View Submissions</Button>
      </Space>
    </Card>
  );
};

export default ProjectForm;
