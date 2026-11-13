"use client";

import * as React from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Check, Eye, EyeOff, Sparkles, Building2, Mail, User, Lock } from "lucide-react";

interface SignupModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
}

export function SignupModal({ open, onOpenChange, trigger }: SignupModalProps) {
  const [fullName, setFullName] = React.useState("");
  const [orgName, setOrgName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [touched, setTouched] = React.useState(false);

  // Password rules validation
  const hasMinLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  const isNameValid = fullName.trim().length > 0;
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!isNameValid) return;
    if (!hasMinLength || !hasLetter || !hasNumber || !hasSpecial) return;
    if (!passwordsMatch) return;

    // Handle signup form action (e.g. redirect to app or API call)
    window.location.href = `https://app.walnutai.ai/register?email=${encodeURIComponent(
      email
    )}&name=${encodeURIComponent(fullName)}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger render={trigger as React.ReactElement} />}
      <DialogContent className="sm:max-w-[480px] p-6 sm:p-7 border border-border/80 bg-card/95 backdrop-blur-xl shadow-2xl rounded-2xl">
        <DialogHeader className="text-left space-y-1.5 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-full border border-orange-500/20 inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              WalnutAI
            </span>
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight text-foreground">
            Create your account
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Start free — no credit card required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          {/* Full name */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="fullname" className="text-xs font-semibold text-foreground/90">
                Full name
              </Label>
              {touched && !isNameValid && (
                <span className="text-xs text-destructive font-medium">
                  Your name is required
                </span>
              )}
            </div>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                id="fullname"
                placeholder="Ada Lovelace"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={() => setTouched(true)}
                required
                className={`pl-9 text-sm ${
                  touched && !isNameValid ? "border-destructive focus-visible:ring-destructive" : ""
                }`}
              />
            </div>
          </div>

          {/* Organization name */}
          <div className="space-y-1.5">
            <Label htmlFor="orgname" className="text-xs font-semibold text-foreground/90">
              Organization name
            </Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                id="orgname"
                placeholder="Acme Corp"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="pl-9 text-sm"
              />
            </div>
          </div>

          {/* Work email */}
          <div className="space-y-1.5">
            <Label htmlFor="workemail" className="text-xs font-semibold text-foreground/90">
              Work email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                id="workemail"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-9 text-sm"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-xs font-semibold text-foreground/90">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="pl-9 pr-10 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="confirmpassword" className="text-xs font-semibold text-foreground/90">
                Confirm password
              </Label>
              {password && confirmPassword && !passwordsMatch && (
                <span className="text-xs text-destructive font-medium">
                  Passwords do not match
                </span>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                id="confirmpassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="pl-9 pr-10 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Password Validation Requirements Checklist */}
          <div className="p-3 rounded-xl bg-muted/40 border border-border/60 space-y-1.5 text-xs">
            <div className="font-medium text-foreground/80 mb-1">Password must contain:</div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className={`flex items-center gap-1.5 ${hasMinLength ? "text-emerald-500 font-medium" : "text-muted-foreground"}`}>
                <div className={`h-3.5 w-3.5 rounded-full flex items-center justify-center ${hasMinLength ? "bg-emerald-500/20 text-emerald-500" : "bg-muted text-muted-foreground"}`}>
                  <Check className="h-2.5 w-2.5" />
                </div>
                <span>At least 8 characters</span>
              </div>
              <div className={`flex items-center gap-1.5 ${hasLetter ? "text-emerald-500 font-medium" : "text-muted-foreground"}`}>
                <div className={`h-3.5 w-3.5 rounded-full flex items-center justify-center ${hasLetter ? "bg-emerald-500/20 text-emerald-500" : "bg-muted text-muted-foreground"}`}>
                  <Check className="h-2.5 w-2.5" />
                </div>
                <span>A letter</span>
              </div>
              <div className={`flex items-center gap-1.5 ${hasNumber ? "text-emerald-500 font-medium" : "text-muted-foreground"}`}>
                <div className={`h-3.5 w-3.5 rounded-full flex items-center justify-center ${hasNumber ? "bg-emerald-500/20 text-emerald-500" : "bg-muted text-muted-foreground"}`}>
                  <Check className="h-2.5 w-2.5" />
                </div>
                <span>A number</span>
              </div>
              <div className={`flex items-center gap-1.5 ${hasSpecial ? "text-emerald-500 font-medium" : "text-muted-foreground"}`}>
                <div className={`h-3.5 w-3.5 rounded-full flex items-center justify-center ${hasSpecial ? "bg-emerald-500/20 text-emerald-500" : "bg-muted text-muted-foreground"}`}>
                  <Check className="h-2.5 w-2.5" />
                </div>
                <span>A special character</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-md shadow-orange-500/20 h-10 text-sm"
          >
            Create account
          </Button>

          {/* Legal / Terms Notice */}
          <p className="text-center text-xs text-muted-foreground leading-relaxed pt-1">
            By creating an account you agree to our{" "}
            <Link
              href="/terms"
              target="_blank"
              className="text-orange-500 hover:underline font-medium"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              target="_blank"
              className="text-orange-500 hover:underline font-medium"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}

