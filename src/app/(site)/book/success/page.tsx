import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thanks",
};

export default function BookSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
      <h1 className="text-3xl font-semibold text-slate-900">Thank you</h1>
      <p className="mt-4 text-slate-600">
        If you completed your booking request, we will review the details and confirm your
        appointment shortly. Questions? Reach us from the contact page—we are happy to help.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact
        </ButtonLink>
      </div>
    </div>
  );
}
