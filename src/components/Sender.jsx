import { useContext, useState } from "react";
import { ChatContext } from "../storage/Context";
import { IoMdSend } from "react-icons/io";
import axios from "axios";
import Reciver from "./Reciver";
import { MdFace4 } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { Button } from "react-bootstrap";
function Sender() {
  const [text, setText] = useState("");


  const { message, setMessage } = useContext(ChatContext);

  async function sendMessage(e) {
    e.preventDefault()
    try {
      const res = await axios.post(
        "https://696dd8ced7bacd2dd714ba5e.mockapi.io/chaboard",
        { text: text, Sender: "Sender" }
      );

     

      setMessage((prev) => { return( [...prev, res.data])
       
      });
      setText("")
    } catch (error) {
      console.log(error);
    }
  }



  async function removeMessage(id) {
    try {
    const res=  await axios.delete(
        `https://696dd8ced7bacd2dd714ba5e.mockapi.io/chaboard/${id}`
      );
     
      alert("delete");
   
      setMessage((prev) => 
        prev.filter((item) => 
          item.id !== id
        )
      );
      
    
    } catch (error) {
      console.log(error);
    }
  }



  return (
    <div
      className=""
      style={{
        width: "360px",
        height: "540px",
        borderRadius: "30px",
        border: "3px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        backgroundColor: "#ece5dd",
        boxShadow: "0 8px 25px rgba(0, 0, 0, 0.35)",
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
        Sender
      </h1>

      <div style={{ flex: "1", padding: "10px", overflow: "auto" }}>
        {message.map((item) => {
          return (
            <div className="d-flex" key={item.id}>
              <span
                style={{
                  background: "light",
                  borderRadius: "30px",
                  padding: "5x",
                }}
              >
                <MdFace4 size={25} />
              </span>
              <p
                key={item.id}
                style={{
                  backgroundColor: "#dcf8c6",
                  padding: "10px",
                  borderRadius: "12px",
                  alignSelf: "flex-end",
                  margin: "5px 0",
                  marginBottom: "8px",
                  fontSize: "1rem",
                  fontWeight: "400",
                }}
              >
                {item.text}
              </p>
              <FaEdit size={22} color="green" className="my-3 mx-2" />

              <MdDeleteForever
                onClick={() => {
                  removeMessage(item.id);
                }}
                size={22}
                color="red"
                className="my-3"
              />
            </div>
          );
        })}
      </div>

      <div
        style={{ display: "flex", padding: "10px", backgroundColor: "#f0f0f0" }}
      >
        <input
          style={{
            borderRadius: "20px",
            padding: "10px",

            color: "black",
            border: "none",
            outline: "none",
            flex: "1",
          }}
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
        />

        <button
          className="mx-3"
          onClick={sendMessage}
          style={{
            borderRadius: "80px",
            padding: "10px",
            backgroundColor: "#2ecc71",
            color: "black",
            border: "none",
          }}
        >
          <IoMdSend size={25} />
        </button>
      </div>
    </div>
  );
}

export default Sender;
