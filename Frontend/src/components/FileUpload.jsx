import { useState } from "react";
import"./FileUpload.css";

function FileUpload({ onUpload }) {
  const[uploading, setUploading] = usestate(false);
  const [error, setError] = usestate("");
  const [file, setFile] = useState(null);

  function handleFileChange(event) {
     setFile(event.target.files[0]);
     setError("");
  
 }

 async function handleUpload(){
  if (!file){
    setError("please choose a file first.");
    return;
  }

  setUploading(true);
  setError("");

  try{
     await uploadPdfRequest(file, token);

} 
catch(error){
  setError(error.message);

}
finally {
  setUploading(false);

}

 }
   
  return (
    <form className="upload-box"    onSubmit={handleSubmit}>
  <input type="file" accept=".pdf,application/pdf"  onChange={handleFileChange}  />
   {error && <p className ="error-text">{error}</p>}
   <button type="submit" onClick={handleUploadClick} disabled={uploading}>
    {uploading? "uploading..." : "upload PDF"}
   </button>
      {file && (
        <p>Selected: {file.name} </p>
      )}

      <button type="submit"> Upload PDF </button>

    </form>
  );
 
}

export default FileUpload;
