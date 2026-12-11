"use client";

import { useId, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/client";
import { registerClubLead, type ClubSignupResult } from "@/lib/api/club";
import { normalizeDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

interface SignUpFormValues {
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

interface SignUpFormProps {
  onSuccess?: (result: ClubSignupResult) => void;
  source?: string;
  submitButtonText?: string;
  tone?: "light" | "dark";
}

export function SignUpForm({
  onSuccess,
  source = "consultation",
  submitButtonText = "ثبت نام",
  tone = "light",
}: SignUpFormProps) {
  const uid = useId();
  const light = tone === "light";
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>();

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (values: SignUpFormValues) => {
    setStatus("idle");
    try {
      const result = await registerClubLead({
        firstName: cleanName(values.firstName),
        lastName: cleanName(values.lastName),
        phone: phoneDigits(values.phoneNumber),
        source,
      });
      reset();
      if (onSuccess) {
        onSuccess(result);
        return;
      }
      setStatus("success");
      setMessage(
        result.already
          ? "این شماره قبلاً در باشگاه مشتریان ثبت شده است."
          : "اطلاعات شما در باشگاه مشتریان ثبت شد.",
      );
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof ApiError && error.message ? error.message : "ارتباط با سرور برقرار نشد.");
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onSubmit={handleSubmit(onSubmit)}
      className="w-full space-y-4"
      dir="rtl"
    >
      <Field id={`${uid}-first`} label="نام" light={light} error={errors.firstName?.message}>
        <Input
          id={`${uid}-first`}
          autoComplete="given-name"
          placeholder="مثلاً سارا"
          className={fieldClass(light)}
          {...register("firstName", {
            required: "نام الزامی است",
            setValueAs: cleanName,
            validate: (value) => cleanName(value).length >= 2 || "نام را کامل‌تر بنویس",
          })}
        />
      </Field>

      <Field id={`${uid}-last`} label="نام خانوادگی" light={light} error={errors.lastName?.message}>
        <Input
          id={`${uid}-last`}
          autoComplete="family-name"
          placeholder="مثلاً محمدی"
          className={fieldClass(light)}
          {...register("lastName", {
            required: "نام خانوادگی الزامی است",
            setValueAs: cleanName,
            validate: (value) => cleanName(value).length >= 2 || "نام خانوادگی را کامل‌تر بنویس",
          })}
        />
      </Field>

      <Field id={`${uid}-phone`} label="شماره موبایل" light={light} error={errors.phoneNumber?.message}>
        <Input
          id={`${uid}-phone`}
          inputMode="tel"
          autoComplete="tel"
          placeholder="09xxxxxxxxx"
          dir="ltr"
          className={cn(fieldClass(light), "text-right")}
          {...register("phoneNumber", {
            required: "شماره موبایل الزامی است",
            setValueAs: (value) => phoneDigits(value),
            validate: (value) => /^09\d{9}$/.test(phoneDigits(value)) || "شماره موبایل معتبر نیست",
          })}
        />
      </Field>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full rounded-full bg-secondary text-base font-bold text-[#063A6B] shadow-md hover:bg-secondary/90"
      >
        {isSubmitting ? "در حال ثبت..." : submitButtonText}
      </Button>

      <AnimatePresence>
        {status !== "idle" && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn(
              "text-center text-sm font-medium",
              status === "success" ? (light ? "text-emerald-700" : "text-secondary") : light ? "text-red-600" : "text-red-200",
            )}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.form>
  );
}

function cleanName(value: string) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, 40);
}

function phoneDigits(value: string) {
  return normalizeDigits(String(value ?? "")).replace(/\D/g, "").slice(0, 11);
}

function fieldClass(light: boolean) {
  return light
    ? "h-12 rounded-2xl border border-[#D5E3F2] bg-[#F5F9FC] px-4 text-base text-[#1F2965] shadow-none placeholder:text-gray-400 focus-visible:ring-[#0A4C8B]/30"
    : "h-12 rounded-full border-0 bg-white/95 px-4 text-base";
}

function Field({
  id,
  label,
  light,
  error,
  children,
}: {
  id: string;
  label: string;
  light: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className={light ? "text-sm text-[#1F2965]" : "text-white"}>
        {label}
      </Label>
      {children}
      {error ? <p className={cn("text-xs", light ? "text-red-600" : "text-red-200")}>{error}</p> : null}
    </div>
  );
}
