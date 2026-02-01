import { useContext } from "react";
import { ChatContext } from "../storage/Context";

function Reciver() {
  const { message } = useContext(ChatContext);
  return (
    <div
      style={{
        width: "360px",
        height: "540px",
        borderRadius: "30px",
        border: "3px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        backgroundColor: "#ece5dd",
        boxShadow:'0 8px 25px rgba(0, 0, 0, 0.35)'
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "1.5rem",
          fontWeight: "500",
          backgroundColor: "#075e54",
          padding: "15px",
          color: "white",
        }}
      >
        Reciver
      </h1>
      <div style={{ padding: "10px", overflow: "auto",flex:'1' }}>
        {message.map((item) => {
          return (
            <div
              style={{
                backgroundColor: "#dcf8c6",
                  padding: "10px",
                  borderRadius: "12px",
                  alignSelf: "flex-end",
                  margin: "5px 0",
                  marginBottom: "8px",
                  fontSize: "1rem",
                
              }}
              key={item.id}
            >
            <h5> {item.Sender}</h5><p> {item.text}</p>
           
            </div>
          );
        })}
      </div>
    </div>
  );
}
// backgroundColor: "#dcf8c6",
// padding: "10px",
// borderRadius: "12px",
// alignSelf: "flex-end",
// margin: "5px 0",
// marginBottom: "8px",
//  fontSize:'1rem',fontWeight:'400'

export default Reciver;
