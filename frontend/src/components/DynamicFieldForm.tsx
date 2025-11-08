import React from "react";
import { Input, Button, Space, Select, Checkbox, Divider } from "antd";
import { PlusOutlined, DeleteOutlined, DragOutlined } from "@ant-design/icons";

export type Field = {
  label: string;
  name: string;
  type: "text" | "textarea" | "number" | "email" | "date" | "checkbox" | "radio" | "select";
  required?: boolean;
  options?: string[];
};

interface Props {
  fields: Field[];
  setFields: React.Dispatch<React.SetStateAction<Field[]>>;
}

const fieldTypes: Field["type"][] = ["text", "textarea", "number", "email", "date", "checkbox", "radio", "select"];

const DynamicFieldForm: React.FC<Props> = ({ fields, setFields }) => {
  const addField = () => {
    const name = `field_${Date.now()}`;
    setFields([...fields, { label: "", name, type: "text", required: false, options: [] }]);
  };

  const updateField = <K extends keyof Field>(index: number, key: K, value: Field[K]) => {
    const newFields = [...fields];
    newFields[index][key] = value;

    // Ensure options array exists for radio/select/checkbox
    if (key === "type" && ["radio", "select", "checkbox"].includes(value as string) && !newFields[index].options) {
      newFields[index].options = [];
    }
    setFields(newFields);
  };

  const removeField = (index: number) => {
    const newFields = [...fields];
    newFields.splice(index, 1);
    setFields(newFields);
  };

  const addOption = (index: number) => {
    const newFields = [...fields];
    if (!newFields[index].options) newFields[index].options = [];
    newFields[index].options!.push(`Option ${newFields[index].options!.length + 1}`);
    setFields(newFields);
  };

  const updateOption = (fieldIndex: number, optionIndex: number, value: string) => {
    const newFields = [...fields];
    if (!newFields[fieldIndex].options) return;
    newFields[fieldIndex].options![optionIndex] = value;
    setFields(newFields);
  };

  const removeOption = (fieldIndex: number, optionIndex: number) => {
    const newFields = [...fields];
    if (!newFields[fieldIndex].options) return;
    newFields[fieldIndex].options!.splice(optionIndex, 1);
    setFields(newFields);
  };

  return (
    <div>
      {fields.map((field, index) => (
        <div key={field.name} style={{ border: "1px solid #eee", padding: 16, marginBottom: 16, borderRadius: 8 }}>
          <Space style={{ marginBottom: 8 }} align="start">
            <DragOutlined />
            <Input
              placeholder="Label"
              value={field.label}
              onChange={(e) => updateField(index, "label", e.target.value)}
              style={{ width: 200 }}
            />
            <Select
              value={field.type}
              onChange={(value) => updateField(index, "type", value)}
              style={{ width: 150 }}
            >
              {fieldTypes.map((type) => (
                <Select.Option key={type} value={type}>
                  {type}
                </Select.Option>
              ))}
            </Select>
            <Checkbox
              checked={field.required}
              onChange={(e) => updateField(index, "required", e.target.checked)}
            >
              Required
            </Checkbox>
            <Button type="link" danger icon={<DeleteOutlined />} onClick={() => removeField(index)} />
          </Space>

          {(field.type === "radio" || field.type === "select" || field.type === "checkbox") && (
            <div style={{ paddingLeft: 40 }}>
              <Divider>Options</Divider>
              {field.options?.map((opt, optIndex) => (
                <Space key={optIndex} style={{ marginBottom: 4 }}>
                  <Input
                    value={opt}
                    onChange={(e) => updateOption(index, optIndex, e.target.value)}
                  />
                  <Button type="link" danger onClick={() => removeOption(index, optIndex)}>
                    Delete
                  </Button>
                </Space>
              ))}
              <Button type="dashed" onClick={() => addOption(index)} icon={<PlusOutlined />}>
                Add Option
              </Button>
            </div>
          )}
        </div>
      ))}

      <Button type="dashed" onClick={addField} block icon={<PlusOutlined />}>
        Add Field
      </Button>
    </div>
  );
};

export default DynamicFieldForm;
