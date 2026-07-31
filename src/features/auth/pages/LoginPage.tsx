import { useState } from 'react';
import Button from '../../../components/ui/Button';
import Textbox from '../../../components/ui/TextBox';

export default function LoginPage() {

  return (<>
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">تسجيل الدخول - ChefNear</h1>
      
        <Textbox text={"أدخل البريد الإلكتروني"}></Textbox>
        <Textbox text={"أدخل كلمه المرور"}></Textbox>
        <Button text={"دخول"}></Button> 
    </div>
  </>
  );
}