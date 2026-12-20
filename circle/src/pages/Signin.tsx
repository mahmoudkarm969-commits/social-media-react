import {  Button, Input } from "@heroui/react";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { schema } from "../schemas/signinschema";
import { authContext } from "../contexts/authContext";


export default function Signin() {

  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const navigate = useNavigate();

  const {setIsAuthenticated} = useContext(authContext)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "mahmoud239@gmail.com",
      password: "Mk2392000*",
    },
    resolver: zodResolver(schema)
  });


  type signinFunction = Parameters<typeof handleSubmit>[0];

  const signin: signinFunction = async (data) => {
    setIsLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    axios.post("https://route-posts.routemisr.com/users/signin", data)
      .then((res) => {
        localStorage.setItem("token", res.data.data.token);
        setSuccessMessage(res.data.message)
        // navigate("/");
        setIsAuthenticated(true)
      })
      .catch((err) => {
        setErrorMessage(err.response.data.meesage)
      })
      .finally(() => {
        setIsLoading(false);
      })

  }
  return (
    <div className="grid gap-6">
      <h1 className="text-center text-3xl font-bold">Sign in</h1>

      <form onSubmit={handleSubmit(signin)} className="grid gap-6 ">
        <Input label="Email"
          labelPlacement="outside-top"
          type="email"
          isRequired
          validationBehavior="aria" placeholder="youremail@example.com"
          {...register("email")}
          isInvalid={!!errors.email?.message
          }
          errorMessage={errors.email?.message}

        />
        <Input label="Password"
          labelPlacement="outside-top"
          type={isVisible ? "text" : "password"}
          isRequired
          validationBehavior="aria"
          placeholder="*********" endContent={
            <button
              aria-label="toggle password visibility"
              className="focus:outline-solid outline-transparent"
              type="button"
              onClick={toggleVisibility}
            >
              {isVisible ? (
                <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>}
          {...register("password")}
          isInvalid={!!errors.password?.message
          }
          errorMessage={errors.password?.message}
        />

        <Button isLoading={isLoading} type="submit" color="primary"> Sign in</Button>

      </form>

    </div>
  )
}

