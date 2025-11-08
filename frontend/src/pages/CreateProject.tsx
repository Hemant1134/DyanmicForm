import React, { useEffect, useState } from "react";
import { Form, Input, Button, message, Spin } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import DynamicFieldForm from "../components/DynamicFieldForm";
import type { Field } from "../components/DynamicFieldForm";
import { createForm, getForm, updateForm } from "../services/api";

const CreateProject: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [fields, setFields] = useState<Field[]>([]);
  const [loading, setLoading] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await getForm(id);
        const data = res.data;
        setFormTitle(data.data.title);
        setFormDescription(data.data.description);
        setFields(data.data.fields || []);
      } catch {
        message.error("Failed to load form");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const onFinish = async () => {
    if (!formTitle) return message.error("Title required");
    if (fields.length === 0) return message.error("Add fields");
    const payload = { title: formTitle, description: formDescription, fields };

    try {
      setLoading(true);
      if (id) await updateForm(id, payload);
      else await createForm(payload);
      message.success(id ? "Form updated" : "Form created");
      navigate("/"); // redirect to Home
    } catch {
      message.error("Failed to save form");
    } finally {
      setLoading(false);
    }
  };

  return loading ? (
    <Spin tip="Loading..." style={{ marginTop: 50 }} />
  ) : (
    <div style={{ display: "flex", justifyContent: "center", padding: 30 }}>
      <div style={{ width: 700, padding: 30, background: "#fff", borderRadius: 8 }}>
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>
          {id ? "Edit Form" : "Create New Form"}
        </h2>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item label="Form Title" required>
            <Input value={formTitle} onChange={(e) => setFormTitle(e.target.value)} />
          </Form.Item>
          <Form.Item label="Form Description">
            <Input.TextArea
              rows={4}
              value={formDescription}
              onChange={(e) => setFormDescription(e.target.value)}
            />
          </Form.Item>
          <Form.Item label="Fields">
            <DynamicFieldForm fields={fields} setFields={setFields} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              {id ? "Update Form" : "Create Form"}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default CreateProject;
