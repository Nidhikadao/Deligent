/*  import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contactus" className="py-20 bg-gray-100 text-center">
      <h2 className="text-4xl font-bold mb-8 text-gray-800">Contact Us</h2>
      <form className="max-w-lg mx-auto space-y-4">
        <Input placeholder="Your Name" />
        <Input placeholder="Your Email" type="email" />
        <Textarea placeholder="Your Message" />
        <Button className="w-full">Send Message</Button>
      </form>
    </section>
  );
} */
"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    // ✅ Replace with your own key from web3forms.com
    formData.append("access_key", "01c63284-6fe8-46e5-80cf-4f5bf37d222a");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅ Message sent successfully!");
      event.target.reset();
    } else {
      console.error("Error:", data);
      setResult("❌ Failed to send message. Try again later.");
    }
  };

  return (
    <section
      id="contactus"
      className="py-20 bg-gradient-to-b from-gray-900 to-black text-center text-white"
    >
      <h2 className="text-4xl font-bold mb-8">Contact Us</h2>
      <form
        onSubmit={onSubmit}
        className="max-w-lg mx-auto space-y-4 bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-purple-500/30"
      >
        <Input
          name="name"
          placeholder="Your Name"
          required
          className="bg-white/10 border border-purple-400/50 text-white"
        />
        <Input
          name="email"
          type="email"
          placeholder="Your Email"
          required
          className="bg-white/10 border border-purple-400/50 text-white"
        />
        <Textarea
          name="message"
          placeholder="Your Message"
          required
          className="bg-white/10 border border-purple-400/50 text-white"
        />
        <Button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 transition-all duration-300"
        >
          Send Message
        </Button>
      </form>
      <p className="mt-4 text-purple-300">{result}</p>
    </section>
  );
}
