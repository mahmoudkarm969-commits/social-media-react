import { addToast, Alert, Button, Input, Select, SelectItem } from "@heroui/react";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { useState } from "react";
import { useForm, useFormState } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {schema} from "../schemas/signupschema"



export default function Signup() {


  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();



  const { handleSubmit, register, formState: { errors } } = useForm(
    {
      defaultValues: {
        name: "Mahmoud",
        email: "mahmoud239@gmail.com",
        dateOfBirth: "2000-09-23",
        gender: "male",
        password: "Mk2392000*",
        rePassword: "Mk2392000*"
      },
      resolver: zodResolver(schema)
    }
  );

  function handleSignUp(data: any) {
    setIsLoading(true);
    console.log(data)
    axios.post("https://route-posts.routemisr.com/users/signup", data)
      .then((res) => {
        addToast({
          title: "success",
          description: <p className="capitalize">{res.data.message}</p>,
          color: "success",
        })
        navigate("/auth/signin");
      })
      .catch((err) => {
        if (err.response) {
          addToast({
            title: "error",
            description: <p className="capitalize">{err.response.data.message}</p>,
            color: "danger",
          })
        }
        else {
          addToast({
            title: "error",
            description: <p className="capitalize">{err.message}</p>,
            color: "danger",
          })
        }
      })
      .finally(() => {
        setIsLoading(false);
      })

  }
  return (
    <div className="grid gap-6">
      <h1 className="text-center text-3xl font-bold">Signup</h1>

      <form onSubmit={handleSubmit(handleSignUp)} className="grid gap-6 ">
        <Input label="Name"
          labelPlacement="outside-top"
          type="text" isRequired
          validationBehavior="aria" placeholder="EX.john"
          {...register("name", { required: true })}
          isInvalid={!!errors.name?.message
          }
          errorMessage={errors.name?.message} />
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

        <Input label="Date of Birth"
          labelPlacement="outside-top"
          type="date"
          isRequired
          validationBehavior="aria"
          {...register("dateOfBirth")}
          isInvalid={!!errors.dateOfBirth?.message
          }
          errorMessage={errors.dateOfBirth?.message}
        />

        <Select label="Gender"
          labelPlacement="outside-top"
          placeholder="select your gender"
          isRequired
          validationBehavior="aria"
          {...register("gender")} isInvalid={!!errors.gender?.message
          }
          errorMessage={errors.gender?.message}
        >
          <SelectItem key={"male"}>Male</SelectItem>
          <SelectItem key={"female"}>Female</SelectItem>
        </Select>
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
        <Input label="Confirm Password"
          labelPlacement="outside-top"
          type={isVisible ? "text" : "password"}
          isRequired
          placeholder="*********"
          validationBehavior="aria" endContent={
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
          {...register("rePassword")}
          isInvalid={!!errors.rePassword?.message}
          errorMessage={errors.rePassword?.message}
        />
        <Button isLoading={isLoading} type="submit" color="primary"> Sign Up</Button>
      </form>

    </div>
  )
}
