import "../../Screens/Home/Home.css";
import React, { useEffect, useState, useRef } from "react";

import PropTypes from 'prop-types';
import { ButtonLoader } from "../../Components/Loader/Loader";

const Alert = ({ type, message }) => (
  <div className={`${ type === "error" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700" } p-4 rounded-lg mb-4 flex justify-between items-center`} >
    <span>{message}</span>
  </div>
)

const Career = () => {
  const fileInputRef = useRef(null);
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [isSubmit, setIsSubmit] = useState(false);
  const [contactData, setContactData] = useState({});
  const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', phone_number: '', file: null, message: '', privacy: false });

  useEffect(() => {
    fetch("/content/career/career.json")
      .then((response) => response.json())
      .then((data) => setContactData(data))
      .catch((error) => console.error("Error loading contact data:", error));
  }, []);

  const changeState = () => {
    setShow(!show);
  };

  const handleChange = (event) => {
    const { name, value, type } = event.target;
    setAlert(null);
    setErrors({});

    if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: event.target.checked }));
    } else if (type === "file") {
      const fileInput = event.target;
      setFormData((prev) => ({ ...prev, [name]: fileInput.files?.[0] || null }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    const phoneRegex = /^(?:\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})|^\+?([0-9]{1,3})[-. ]?([0-9]{3})[-. ]?([0-9]{3})[-. ]?([0-9]{4})|^\+([0-9]{1,3})[-. ]?([0-9]{3})[-. ]?([0-9]{3})[-. ]?([0-9]{4})$)$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let fieldErrors = {};

    if (!formData.first_name.trim()) fieldErrors.first_name = "First name is required";
    if (!formData.last_name.trim()) fieldErrors.last_name = "Last name is required";
    if (!formData.email.trim()) fieldErrors.email = "Email is required";
    if (!emailRegex.test(formData.email)) fieldErrors.email = "Please enter a valid email address";
    if (!formData.phone_number.trim()) fieldErrors.phone_number = "Phone number is required";
    if (!phoneRegex.test(formData.phone_number)) fieldErrors.phone_number = "Please enter a valid phone number";
    if (!formData.file) fieldErrors.file = "Resume/CV is required";
    if (!formData.message.trim()) fieldErrors.message = "Message is required";
    if (!formData.privacy) fieldErrors.privacy = "Please accept the privacy policy";

    setAlert(null);
    setErrors(fieldErrors);
    return Object.keys(fieldErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      console.log('Form has errors');
      return;
    }

    setIsSubmit(true);
    const formDataRequest = new FormData();
    formDataRequest.append('form-name', 'career');
    formDataRequest.append('email', formData.email);
    formDataRequest.append('message', formData.message);
    formDataRequest.append('privacy', formData.privacy);
    formDataRequest.append('last_name', formData.last_name);
    formDataRequest.append('first_name', formData.first_name);
    formDataRequest.append('phone_number', formData.phone_number);
    if (formData.file) formDataRequest.append('file', formData.file);

    try {
      const response = await fetch('/career', { method: 'POST', headers: { 'Accept': 'application/json' }, body: formDataRequest });

      if (!response.ok) {
        setAlert({ type: 'error', message: 'Form submission failed' });
        setIsSubmit(false);
        return;
      };

      setErrors({});
      setIsSubmit(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setAlert({ type: 'success', message: 'Application submitted successfully.' });
      setFormData({ first_name: '', last_name: '', email: '', phone_number: '', file: null, message: '', privacy: false });
    } catch (error) {
      setIsSubmit(false);
      setAlert({ type: 'error', message: error || 'Something wrong occurred. Please try again', });
    }
  };

  return (
    <>
      <div className="contact-page container overflow-x-hidden">
        <section className="about-hero h-auto">
          <div className="bg-transparent absolute w-[100vw] z-[100]">
            <nav className="hidden md:flex text-xl py-5 justify-between px-24 text-white">
              <a href="/">
                <img src="/assets/RAFA-Racing-Mark-Wht 1.png" alt="Rafa" className="h-[30px]" />
              </a>
              <a href="/about">
                <p className="font-Titillium text-[16px]">About</p>
              </a>
              <a href="/amenities">
                <p className="font-Titillium text-[16px]">
                  Amenities & Services
                </p>
              </a>
              <a href="/performance">
                <p className="font-Titillium text-[16px] text-black">
                  Performance Center
                </p>
              </a>
              <a href="/career">
                <p className="font-Titillium text-[16px] text-black">
                  Careers
                </p>
              </a>
              <a href="/contact">
                <p className="font-Titillium text-[16px] text-black">Contact</p>
              </a>
            </nav>

            <nav className="block md:hidden">
              <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse" >
                  <img src="/assets/RAFA-Racing-Mark-Wht 1.png" className="h-8" alt="Rafa" />
                </a>
                <button onClick={() => { changeState(); }} data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white" aria-controls="navbar-default" aria-expanded="false" >
                  <img src="/assets/open-menu.png" style={{ maxWidth: "unset" }} className={show ? "hidden" : ""} alt="" />
                  <img src="/assets/close-menu.png" style={{ maxWidth: "unset" }} className={!show ? "hidden" : ""} alt="" />
                </button>

                <div className={ show ? "w-full md:block md:w-auto bg-[#ba2427] z-[20]" : "hidden" } id="navbar-default" >
                  <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0  text-[30px]">
                    <li>
                      <a href="/about" className="block py-2 px-3 text-white font-Titillium" aria-current="page" >
                        About
                      </a>
                    </li>
                    <li>
                      <a href="/amenities" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Amenities & Services
                      </a>
                    </li>
                    <li>
                      <a href="/performance" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Performance Center
                      </a>
                    </li>
                    <li>
                      <a href="/career" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Careers
                      </a>
                    </li>
                    <li>
                      <a href="/contact" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </div>

          <div className="md:flex w-[100vw] md:h-[100vh]">
            <div className="md:w-[60%] w-[100%] bg-[#E72427] flex flex-col justify-center md:px-24 px-5 max-[768px]:h-[40vh] left-section">
              <div className="absolute overlay w-[50%] max-[768px]:hidden"></div>

              <div className="flex flex-col gap-5 overflow-hidden  mb-[-18px] ultimate-escape">
                <div className="text-white text-6xl max-[768px]: text-[2rem]">
                  <div className="">
                    <h1 className="text-white leading-none">
                      {contactData?.title}
                    </h1>
                  </div>
                </div>
              </div>

              <div className="flex flex-col py-10 ultimate-escape max-[768px]:hidden">
                <div className="text-white flex family-text"> <p> {`${contactData?.description}`} </p> </div>
              </div>

              <div className="flex flex-col pt-10 ultimate-escape max-[768px]:hidden">
                <div className="text-white flex family-text"> <p>{contactData?.address}</p> </div>
              </div>

              <div className="flex gap-10 mt-24 ultimate-escape  max-[768px]:hidden">
                <div> <a href="https://www.instagram.com/rafaracing.club"> <img src="/assets/instagram-black.png" alt="Instagram" /> </a> </div>
                <div> <a href="https://www.youtube.com/@rafaracingclub"> <img src="/assets/youtube-black.png" alt="Youtube" /> </a> </div>
                <div> <a href="https://www.tiktok.com/@rafaracing.club"> <img src="/assets/tiktok-black.png" alt="Tiktok" /> </a> </div>
              </div>
            </div>
            
            <div className="w-[40%]  max-[768px]:w-[100%] bg-white  flex flex-col justify-center px-5 md:px-24 pt-5">
              {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
              <form onSubmit={handleSubmit} name="career" id="careerForm" method="POST" data-netlify="true" data-netlify-debug="true" netlify-honeypot="bot-field">
                <input type="hidden" name="form-name" value="career" />

                <div className="grid grid-cols-2 gap-4">
                  <div className="mb-5">
                    <label htmlFor="first_name" className="block mb-2 text-sm font-medium"> First name </label>
                    <input onChange={handleChange} type="text" id="first_name" name="first_name" value={formData.first_name} className="border border-gray-300 text-sm rounded-lg block w-full p-2.5" placeholder="First name" />
                    {errors.first_name && <p className="text-red-600 text-sm">{errors.first_name}</p>}
                  </div>

                  <div className="mb-5">
                    <label htmlFor="last_name" className="block mb-2 text-sm font-medium"> Last name </label>
                    <input onChange={handleChange} type="text" id="last_name" name="last_name" value={formData.last_name} className="border border-gray-300 text-sm rounded-lg block w-full p-2.5" placeholder="Last name" />
                    {errors.last_name && <p className="text-red-600 text-sm">{errors.last_name}</p>}
                  </div>
                </div>

                <div className="mb-5">
                  <label htmlFor="email" className="block mb-2 text-sm font-medium"> Email </label>
                  <input onChange={handleChange} type="email" id="email" name="email" value={formData.email} className="border border-gray-300 text-sm rounded-lg block w-full p-2.5" placeholder="you@company.com" />
                  {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
                </div>

                <div className="mb-5">
                  <label htmlFor="phone_number" className="block mb-2 text-sm font-medium"> Phone number </label>
                  <input onChange={handleChange} type="tel" id="phone_number" name="phone_number" value={formData.phone_number} className="border border-gray-300 text-sm rounded-lg block w-full p-2.5" placeholder="+1 (555) 000-0000" />
                  {errors.phone_number && <p className="text-red-600 text-sm">{errors.phone_number}</p>}
                </div>

                <div className="mb-5">
                  <label htmlFor="file" className="block mb-2 text-sm font-medium"> Resume/CV </label>
                  <div className="flex gap-2">
                    <input ref={fileInputRef} onChange={handleChange} type="file" id="file" name="file" accept=".pdf,.doc,.docx" className="block w-full text-sm border border-gray-300 rounded-lg cursor-pointer p-2.5 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100" />
                    <button type="button" onClick={() => { if (fileInputRef.current) fileInputRef.current.value = "" }} className="px-4 py-2.5 border border-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50" > Clear </button>
                  </div>
                  {errors.file && <p className="text-red-600 text-sm">{errors.file}</p>}
                  <p className="mt-1 text-xs text-gray-500">Max file size: 10MB. Supported files: PDF, DOC, DOCX</p>
                </div>

                <div className="mb-5">
                  <label htmlFor="message" className="block mb-2 text-sm font-medium"> Message </label>
                  <textarea onChange={handleChange} id="message" name="message" value={formData.message} rows={4} className="border border-gray-300 text-sm rounded-lg block w-full p-2.5" placeholder="Leave us a message..." />
                  {errors.message && <p className="text-red-600 text-sm">{errors.message}</p>}
                </div>

                <div className="flex items-center gap-2">
                  <input onChange={handleChange} type="checkbox" id="privacy" name="privacy" checked={formData.privacy} className="w-4 h-4 border border-gray-300 rounded" />
                  <label htmlFor="privacy" className="text-sm"> You agree to our friendly privacy policy </label>
                  {errors.privacy && <p className="text-red-600 text-sm">{errors.privacy}</p>}
                </div>

                <button disabled={isSubmit} type="submit" className="px-10 py-4 mt-[10px] w-[100%] rounded-3xl font-Titillium uppercase tracking-[1px] text-[12px] font-bold bg-gradient-to-r from-[#811416] to-[#ba2427] text-white transition-opacity">
                  {isSubmit ? <ButtonLoader /> : 'Submit Application' }
                </button>
              </form>

              <div className="flex flex-col pt-5 ultimate-escape md:hidden">
                <div className="flex family-text"> <p>{`For brand partnership inquiries:${contactData?.description}`}</p> </div>
              </div>

              <div className="flex flex-col pt-5 ultimate-escape md:hidden">
                <div className="flex family-text"> <p> 5236 Brittmoore Rd <br /> Houston, Texas 77041 </p> </div>
              </div>

              <div className="flex justify-between py-5 ultimate-escape  md:hidden">
                <div> <a href="https://www.instagram.com/rafaracing.club"> <img src="/assets/instagram-black.png" alt="Instagram" /> </a> </div>
                <div> <a href="https://www.youtube.com/@rafaracingclub"> <img src="/assets/youtube-black.png" alt="Youtube" /> </a> </div>
                <div> <a href="https://www.tiktok.com/@rafaracing.club"> <img src="/assets/tiktok-black.png" alt="Tiktok" /> </a> </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

Alert.propTypes = {
  type: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
};

export default Career;
