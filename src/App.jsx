
import { useFormStatus } from "react-dom";
import './index.css'
import './App.css'
export default function App() {
  async function handleSubmit(formData) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Submitted:", formData.get("username"));
  }

  function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <button type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Submit"}
      </button>
    );
  }

  return (
    <form action={handleSubmit}>
      <input name="username" placeholder="Enter name" />
      <SubmitButton />
    </form>
  );
}


