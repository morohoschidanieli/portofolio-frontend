import styled from "styled-components";
import { faCommentDots } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { motion } from "framer-motion";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
import { useClickOutside } from "../../hooks/useClickOutside";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { useTouchMoveOutside } from "../../hooks/useTouchMoveOutside";

const ContactLayout = styled.section(
  ({ theme }) => ` 
    position:fixed;
    height:auto;
    width:400px;
    right:40px;
    bottom:30px;
    padding:10px;
    background-color:transparent;

    @media screen and (max-width: ${theme.breakpoints.md})  {
    width:auto;
    bottom:0px;
    right:0px;
    padding:20px;
  }`
);

const ContactWrapper = styled.div`
    position:relative;
    display:flex;
    flex-direction:column;
    height:100%;
    width:100%;
`;

const ContactButtonWrapper = styled.div`
    display:flex;
    justify-content:end
`;

const ContactButton = styled.button(
  ({ theme }) => `
  
  display:flex;
  justify-content:center;
  align-items:center;
  height:60px;
  width:60px;
  padding:0;
  border:none;
  border-radius:50%;
  cursor:pointer;
  border-image-source:${theme.gradientColor};
  background:${theme.gradientColor};
`
);

const ContactButtonIcon = styled(FontAwesomeIcon)`
  color:white;
  font-size:24px
`;

const ContactForm = styled.div(
  ({ theme }) => `
  display:flex;
  flex-direction:column;
  height:450px;
  border-radius:${theme.console.window.radius};
  padding: ${theme.console.window.padding};
  box-shadow: ${theme.boxShadow};
  margin:10px 0;
  background-color:${theme.console.window.background};
  font-family:${theme.fonts.Courier};
  color:${theme.console.window.fontPathColor};  
  `
);

const ContactFormTitle = styled.div(
  ({ theme }) => `
    font-size: ${theme.fontSizes.console};
    color:${theme.console.window.fontPathColor};  
    margin-bottom:30px;
`
);

const Label = styled.label`
  width:100%;
  margin:10px 0px;
`;

const Input = styled.input(
  ({ theme }) => `
  width:100%;
  height:22px;
  padding:4px;
  border:none;
  font-size:16px;
  font-family:${theme.fonts.Courier};
  border-radius: 0.5rem;`
);

const TextArea = styled.textarea(
  ({ theme }) => `
  width:100%;
  padding:4px;
  height:22px;
  border:none;
  resize: none; 
  min-height:100px;
  font-size:16px;
  font-family:${theme.fonts.Courier};
  border-radius: 0.5rem;`
);

const FormControl = styled.div`
  text-align:left;
  margin:14px 0px;
`;

const SubmitButton = styled.button(
  ({ theme }) => `
  width:100%;
  background-color:${theme.console.window.fontPathColor};
  border:none;
  border-radius:${theme.console.window.radius};
  height:32px;
  cursor:pointer;
  font-family:${theme.fonts.Courier};
  color:black;
  font-size:16px;`
);

const ErrorMessage = styled.div`
  font-size:14px;
  color:#ff8a8a;
`;

const SuccessMessageRequest = styled.div`
  width: 100%;
  margin:6px 0;
`;

const ErrorMessageRequest = styled.div`
  width: 100%;
  margin:6px 0;
  color:#ff8a8a;
`;

type FormFieldName = "name" | "email" | "content";

type FormField = {
  value: string;
  isValid?: boolean;
  regex: RegExp;
  errorMessage: string;
};

const initialFormData: Record<FormFieldName, FormField> = {
  name: {
    value: "",
    regex: new RegExp("([A-ZÀ-ÿ][-,a-z. ']+[ ]*)+"),
    errorMessage: "Name is required",
  },
  email: {
    value: "",
    regex: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
    errorMessage: "Please enter a valid email address",
  },
  content: {
    value: "",
    regex: /\S/,
    errorMessage: "Message is required",
  },
};

const Contact = () => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState({
    message: "",
    show: false,
    type: "success",
  });
  const [formData, setFormData] = useState(initialFormData);
  const clickRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const contactButtonRef = useRef<HTMLButtonElement>(null);
  useClickOutside(clickRef, () => hideContactForm());
  useTouchMoveOutside(clickRef, () => hideContactForm());
  useEscapeKey(showContactForm, () => {
    hideContactForm();
    contactButtonRef.current?.focus();
  });

  useEffect(() => {
    if (showContactForm) nameInputRef.current?.focus();
  }, [showContactForm]);

  const showContactFormHandler = () => {
    setShowContactForm(!showContactForm);
  };

  const hideContactForm = () => {
    setShowContactForm(false);
  };

  const submitFormHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch(
        import.meta.env.REACT_APP_CONTACT_SERVER_LINK ?? "",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name.value,
            email: formData.email.value,
            content: formData.content.value,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setError({
        message: "Message sent successfully!",
        show: true,
        type: "success",
      });
      setFormData(initialFormData);
    } catch (err) {
      setError({
        message: "An error has occurred!",
        show: true,
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onChangeInputHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value } = e.target;
    const name = e.target.name as FormFieldName;

    setFormData((prevData) => ({
      ...prevData,
      [name]: {
        ...prevData[name],
        value,
        isValid: prevData[name].regex.test(value),
      },
    }));
  };

  const variants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: "-100%" },
  };

  return (
    <ContactLayout ref={clickRef} aria-label="Contact">
      <ContactWrapper>
        {showContactForm && (
          <motion.div
            animate={showContactForm ? "open" : "closed"}
            variants={variants}
          >
            <ContactForm id="contact-form">
              <ContactFormTitle>contact me</ContactFormTitle>
              <form onSubmit={(e) => submitFormHandler(e)}>
                <FormControl>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    onChange={(e) => onChangeInputHandler(e)}
                    ref={nameInputRef}
                    id="name"
                    placeholder="Name"
                    name="name"
                    type="text"
                    value={formData.name.value}
                    required
                    aria-invalid={formData.name.isValid === false}
                    aria-describedby="name-error"
                    autoComplete="name"
                    disabled={isLoading}
                  />

                  {formData.name.isValid === undefined ? (
                    ""
                  ) : formData.name.isValid ? (
                    ""
                  ) : (
                    <ErrorMessage id="name-error" role="alert">
                      {formData.name.errorMessage}
                    </ErrorMessage>
                  )}
                </FormControl>
                <FormControl>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    onChange={(e) => onChangeInputHandler(e)}
                    id="email"
                    placeholder="Email"
                    name="email"
                    type="email"
                    value={formData.email.value}
                    required
                    aria-invalid={formData.email.isValid === false}
                    aria-describedby="email-error"
                    autoComplete="email"
                    disabled={isLoading}
                  />
                  {formData.email.isValid === undefined ? (
                    ""
                  ) : formData.email.isValid ? (
                    ""
                  ) : (
                    <ErrorMessage id="email-error" role="alert">
                      {formData.email.errorMessage}
                    </ErrorMessage>
                  )}
                </FormControl>
                <FormControl>
                  <Label htmlFor="content">Message</Label>
                  <TextArea
                    onChange={(e) => onChangeInputHandler(e)}
                    id="content"
                    placeholder="Your message"
                    name="content"
                    value={formData.content.value}
                    required
                    aria-invalid={formData.content.isValid === false}
                    aria-describedby="content-error"
                    disabled={isLoading}
                  />
                  {formData.content.isValid === undefined ? (
                    ""
                  ) : formData.content.isValid ? (
                    ""
                  ) : (
                    <ErrorMessage id="content-error" role="alert">
                      {formData.content.errorMessage}
                    </ErrorMessage>
                  )}
                </FormControl>
                <SubmitButton
                  disabled={
                    formData.content.value.length === 0 ||
                    !formData.email.isValid ||
                    !formData.name.isValid ||
                    isLoading
                  }
                >
                  {isLoading ? <LoadingSpinner /> : "Submit"}
                </SubmitButton>
                <br />
                {error.show ? (
                  error.type === "success" ? (
                    <SuccessMessageRequest role="status">
                      {error.message}
                    </SuccessMessageRequest>
                  ) : (
                    <ErrorMessageRequest role="alert">{error.message}</ErrorMessageRequest>
                  )
                ) : (
                  ""
                )}
              </form>
            </ContactForm>
          </motion.div>
        )}
        <ContactButtonWrapper>
          <motion.div
            initial={{ scale: 0 }}
            animate={
              showContactForm
                ? { rotate: -360, scale: 1.1 }
                : { rotate: 360, scale: 1 }
            }
          >
            <ContactButton
              ref={contactButtonRef}
              type="button"
              title="Contact"
              aria-label={showContactForm ? "Close contact form" : "Contact me"}
              aria-expanded={showContactForm}
              aria-controls={showContactForm ? "contact-form" : undefined}
              onClick={() => showContactFormHandler()}
            >
              <ContactButtonIcon icon={faCommentDots} />
            </ContactButton>
          </motion.div>
        </ContactButtonWrapper>
      </ContactWrapper>
    </ContactLayout>
  );
};

export default Contact;
