import React, { useEffect, useState } from "react";
import { Form, Input, InputNumber, Button, Checkbox, Radio, Select, message, Spin } from "antd";
import { useParams, useNavigate } from "react-router-dom";
import { getForm, submitFormResponse } from "../services/api";

const FormResponse: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formDef, setFormDef] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [answers, setAnswers] = useState<any>({});

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const res = await getForm(id!);
        setFormDef(res.data.data);
      } catch {
        message.error("Failed to load form");
      } finally {
        setLoading(false);
      }
    };
    fetchForm();
  }, [id]);

  const handleChange = (name: string, value: any) => {
    setAnswers({ ...answers, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      await submitFormResponse(id!, answers);
      message.success("Response submitted");
      navigate("/"); // redirect to Home
    } catch {
      message.error("Failed to submit response");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spin tip="Loading..." style={{ marginTop: 50 }} />;

  return (
    <div style={{ maxWidth: 700, margin: "30px auto", padding: 20, background: "#fff", borderRadius: 8 }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>{formDef.title}</h2>
      <p>{formDef.description}</p>
      {formDef.fields.map((f: any) => {
        switch (f.type) {
          case "text":
          case "email":
          case "number":
          case "date":
            return (
              <Form.Item key={f.name} label={f.label} required={f.required}>
                <Input
                  type={f.type}
                  value={answers[f.name] || ""}
                  onChange={(e) => handleChange(f.name, e.target.value)}
                />
              </Form.Item>
            );
          case "textarea":
            return (
              <Form.Item key={f.name} label={f.label} required={f.required}>
                <Input.TextArea
                  value={answers[f.name] || ""}
                  onChange={(e) => handleChange(f.name, e.target.value)}
                />
              </Form.Item>
            );
          case "checkbox":
            return (
              <Form.Item key={f.name}>
                <Checkbox
                  checked={answers[f.name] || false}
                  onChange={(e) => handleChange(f.name, e.target.checked)}
                >
                  {f.label}
                </Checkbox>
              </Form.Item>
            );
          case "radio":
            return (
              <Form.Item key={f.name} label={f.label} required={f.required}>
                <Radio.Group
                  value={answers[f.name]}
                  onChange={(e) => handleChange(f.name, e.target.value)}
                >
                  {f.options?.map((o: string) => (
                    <Radio key={o} value={o}>
                      {o}
                    </Radio>
                  ))}
                </Radio.Group>
              </Form.Item>
            );
          case "select":
            return (
              <Form.Item key={f.name} label={f.label} required={f.required}>
                <Select
                  value={answers[f.name]}
                  onChange={(val) => handleChange(f.name, val)}
                >
                  {f.options?.map((o: string) => (
                    <Select.Option key={o} value={o}>
                      {o}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            );
          default:
            return null;
        }
      })}
      <Button type="primary" loading={submitting} onClick={handleSubmit} block>
        Submit
      </Button>
    </div>
  );
};

export default FormResponse;
