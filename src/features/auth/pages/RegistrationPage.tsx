import { useFormik } from 'formik';
import Button from '../../../components/ui/Button';
import * as Yup from 'yup';

function TextBOX({ formik, name, placeholder, type = "text" }){
    const value = formik.values[name];
    const error = formik.errors[name];
    const touched = formik.touched[name];

    return(
    <>
        <input 
        type={type} 
        name={name}
        placeholder={placeholder}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={value}
        className="p-2 border rounded-lg h-10 border-gray-500"
        />
        {error && touched && <div className="text-red-500 text-xs">{error as string}</div>}
    </>
    )
}

export default function RegistrationPage(){

    function handleRegister(values){
    console.log(values);
    }

    let userSchema =Yup.object().shape({
    usertype: Yup.string().oneOf(['chef', 'user'], 'يجب اختيار نوع المستخدم').required('نوع المستخدم مطلوب'),
    name: Yup.string().min(3,"الاسم يجب أن يكون أكثر من 3 أحرف").max(10,"الاسم يجب أن يكون أقل من 10 أحرف").required('الاسم مطلوب'),
    email: Yup.string().email('البريد الإلكتروني غير صحيح').required('البريد الإلكتروني مطلوب'),
    password: Yup.string().min(6,"كلمه المرور يجب ان تكون اكثر من 6 احرف").required('كلمه المرور مطلوبه'),
    repassword: Yup.string().oneOf([Yup.ref('password'), null], 'كلمتا المرور غير متطابقتين'),
    phone: Yup.string().matches(/^[0-9]{10}$/, 'رقم الهاتف غير صحيح').required('رقم الهاتف مطلوب')
    
    // ,
    // website: Yup.string().url().nullable()
    })

    const formik = useFormik({
    initialValues: {
        usertype: '',
        name: '',
        email: '',
        password: '',
        repassword: '',
        phone: '',
    },
    validationSchema: userSchema 
    ,onSubmit: handleRegister
    
    });

    return(
        <>
<div className="flex flex-1 items-center justify-center min-h-screen">
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3 w-80 m-2 bg-amber-100 p-4 rounded-lg border-1 border-amber-400">

            <select
                name="usertype"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.usertype}
                className="p-2 border rounded-lg h-10 border-gray-500"
            >
                <option value="" label="اختر نوع الحساب" />
                <option value="user">مستخدم</option>
                <option value="chef">شيف</option>
            </select>
            {formik.errors.usertype && formik.touched.usertype && <div className="text-red-500 text-xs">{formik.errors.usertype}</div>}
            <TextBOX formik={formik} name="name" placeholder="الاسم" />
            <TextBOX formik={formik} name="email" placeholder="البريد الإلكتروني" type="email" />
            <TextBOX formik={formik} name="password" placeholder="كلمة المرور" type="password" />  
            <TextBOX formik={formik} name="repassword" placeholder="تأكيد كلمة المرور" type="password" />
            <TextBOX formik={formik} name="phone" placeholder="رقم الهاتف" type="tel" />

            <Button type="submit" text="Register" />

        </form>
</div>
        </>
    )
}