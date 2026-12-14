"use client";
import { MessageCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { categoryNames } from "@/data/categories";
import { places } from "@/data/places";
import { enquiryMessage, todayISO, validateEnquiry, whatsappLink, type Enquiry, type EnquiryErrors } from "@/lib/booking";

const empty: Enquiry = { from: "Hyderabad", destination: "", date: "", travellers: "2", category: "" };

export default function BookingForm() {
  const params = useSearchParams();
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentLink, setSentLink] = useState("");
  const [today, setToday] = useState<string>();

  useEffect(() => setToday(todayISO()), []);

  // "Book Now" links prefill the form through the URL
  const destination = params.get("destination");
  const category = params.get("category");
  useEffect(() => {
    setValues((v) => ({
      ...v,
      destination: destination ?? v.destination,
      category: category && categoryNames.includes(category) ? category : v.category,
    }));
  }, [destination, category]);

  const set = (name: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    setErrors((x) => ({ ...x, [name]: undefined }));
    setSentLink("");
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const link = whatsappLink(enquiryMessage(values));
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const props = (name: keyof Enquiry) => ({
    id: name,
    name,
    value: values[name],
    onChange: set(name),
    required: true,
    className: "field",
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const field = (name: keyof Enquiry, label: string, control: React.ReactNode, wide = "") => (
    <div className={`min-w-0 ${wide}`}>
      <label htmlFor={name} className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-white/65">{label}</label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm text-[#ffb4a6]">{errors[name]}</p>}
    </div>
  );

  return (
    <form noValidate onSubmit={submit} className="glass grid min-w-0 gap-5 rounded-[2rem] p-6 shadow-2xl shadow-black/40 sm:grid-cols-2 md:p-10">
      {field("from", "Starting location", <input {...props("from")} autoComplete="address-level2" />)}
      {field(
        "destination",
        "Destination",
        <>
          <input {...props("destination")} list="destination-list" placeholder="e.g. Tirupati" />
          <datalist id="destination-list">{places.map((d) => <option key={d.slug} value={d.name} />)}</datalist>
        </>,
      )}
      {field("date", "Travel date", <input {...props("date")} type="date" min={today} />)}
      {field("travellers", "Number of travellers", <input {...props("travellers")} type="number" inputMode="numeric" min={1} max={500} />)}
      {field(
        "category",
        "Tour category",
        <select {...props("category")}>
          <option value="">Select a category</option>
          {categoryNames.map((c) => <option key={c}>{c}</option>)}
        </select>,
        "sm:col-span-2",
      )}
      <button type="submit" className="btn btn-sun sm:col-span-2">
        <MessageCircle className="size-5" /> Send enquiry on WhatsApp
      </button>
      <p role="status" className="text-center text-sm text-white/70 sm:col-span-2">
        {sentLink ? (
          <>
            Your message is ready. Press send in WhatsApp to reach us.{" "}
            <a href={sentLink} target="_blank" rel="noopener noreferrer" className="text-sand underline">Open WhatsApp</a>
          </>
        ) : (
          "Tell us your plan and we will reply with options."
        )}
      </p>
    </form>
  );
}
