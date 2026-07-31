import { useState } from "react";

export default function Textbox(props){

      const [email, setEmail] = useState('');
    
      const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Logging in with:', email);
      };
    
      return (
      <>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80 m-2">
          <input 
            type="email" 
            placeholder={props.text} 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 border rounded-lg"
          />
        </form>
      </>
      )
}