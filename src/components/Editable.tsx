import { useState } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function Editable({ value, onChange }: Props) {
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(value);

  if (edit) {
    return (
      <input
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => {
          setEdit(false);
          onChange(text);
        }}
        autoFocus
      />
    );
  }

  return (
    <p
      className="dim editable-row"
      onClick={() => setEdit(true)}
      title="اضغط للتعديل"
    >
      {value}
    </p>
  );
}