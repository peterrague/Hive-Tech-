export type FormState = {
  status: "idle" | "success" | "error";
  message: string;
  mailto?: string;
  fieldErrors?: Record<string, string[]>;
};

export const initialFormState: FormState = { status: "idle", message: "" };
