
import FileUpload from "../components/FileUpload.jsx";
import { usestate } from "react";
import { uploadPDFRequest } from "../services/api";
import { useAuth } from "../hooks/useAuth";

const MAX_SIZE_MB = 10;
const ALLOWED_TYPES = [
  "application/pdf",
  "text/plain",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

function Upload() {
  const {logout} = useAuth();
  const [file, setFile]= useState(null);
  const[loading, setLoading]=useState(false);
  const [error, setError] = useState("");
  const[success, setSuccess]= useState("");
  const [result, setResult] = useState(null);

  function handleFileChange(event){
    const selected = event.target.files[0];
    setError("");
    setSuccess("");
    setFile(null);

    if(!selected) return;

    if(!ALLOWED_TYPES.includes(selected.type)) {
      setError("Only PDF, DOCX, or TXT files are allowed.")
      return;
    }
    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File must be smaller than ${MAX_SIZE_MB}MB.`);
      return;
    }
      setFile(selected);
  }
  
  
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!file) {
      setError("Please choose a file first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try{
      await uploadPDFRequest(file,);
      setSuccess("File uploaded successfully!");
      setFile(null);
      form.reset(); // clears the file input
    } catch (err) {
      if (err.status === 401) {
        logout(); // Assuming you have a logout function from useAuth // token expired or invalid, DashboardLayout will redirect to /login
        return;
      }
      setError("err.message");
    } finally {
      setLoading(false);
    }
  }
 

   

  return (
    <div className="page">

      <h1>Upload Study Material</h1>

      <p>
        Upload a PDF and let AI help you study it.
      </p>
      <form onSubmit={handleSubmit}>
        <input 
        type="file" 
        accept=".pdf,.docx,.txt" 
        onChange={handleFileChange} 
        disabled={loading}
        />
      <div className="upload-result">
     
      {file && <p>Selected file: {file.name}</p>}
      {success && <p className="success">{success}</p>} 
      {error && <p className ="error">{error}</p>}
          {/* render whatever the backend returns, e.g. result.summary */}
          <button type="submit" disabled ={loading || !file}>
             {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
         </form>
    </div>
  );
}
   



export default Upload;

