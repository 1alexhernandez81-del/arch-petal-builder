import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { adminField, adminLabel } from "./AdminCard";

interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: "current-password" | "new-password";
  minLength?: number;
}

const PasswordField = ({ id, label, value, onChange, autoComplete, minLength }: Props) => {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className={adminLabel}>{label}</label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          className={`${adminField} pr-12`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-0 inset-y-0 w-12 flex items-center justify-center text-muted-foreground hover:text-brand-onyx"
        >
          {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default PasswordField;
