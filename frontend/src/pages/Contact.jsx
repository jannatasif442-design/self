import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

function Contact() {
  return (
    <section className="min-h-screen bg-[#FBF6F4] py-16 px-5 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A08078]">
            Get In Touch
          </p>

          <h1 className="mt-3 text-5xl sm:text-6xl font-serif text-[#5D4843]">
            Contact Us
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-gray-500 leading-7">
            Have a question about a product, your order, or your skincare
            routine? We would love to hear from you.
          </p>

        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Contact Information */}
          <div className="bg-white rounded-3xl border border-[#eee4e1] p-8 sm:p-10">

            <h2 className="text-3xl font-serif text-[#5D4843]">
              We'd love to hear from you
            </h2>

            <p className="mt-4 text-gray-500 leading-7">
              Our team is here to help you with product questions,
              orders, skincare recommendations, and anything else
              you need.
            </p>

            {/* Email */}
            <div className="mt-8 flex items-start gap-4">

              <div className="w-12 h-12 rounded-full bg-[#FBF6F4] flex items-center justify-center text-[#8C6F68]">
                <Mail size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-[#5D4843]">
                  Email
                </h3>

                <p className="mt-1 text-gray-500">
                  hello@skincarebyjannah.com
                </p>
              </div>

            </div>

            {/* Phone */}
            <div className="mt-6 flex items-start gap-4">

              <div className="w-12 h-12 rounded-full bg-[#FBF6F4] flex items-center justify-center text-[#8C6F68]">
                <Phone size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-[#5D4843]">
                  Phone / WhatsApp
                </h3>

                <p className="mt-1 text-gray-500">
                  +92 300 0000000
                </p>
              </div>

            </div>

            {/* Location */}
            <div className="mt-6 flex items-start gap-4">

              <div className="w-12 h-12 rounded-full bg-[#FBF6F4] flex items-center justify-center text-[#8C6F68]">
                <MapPin size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-[#5D4843]">
                  Location
                </h3>

                <p className="mt-1 text-gray-500">
                  Lahore, Pakistan
                </p>
              </div>

            </div>

            {/* Hours */}
            <div className="mt-6 flex items-start gap-4">

              <div className="w-12 h-12 rounded-full bg-[#FBF6F4] flex items-center justify-center text-[#8C6F68]">
                <Clock size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-[#5D4843]">
                  Customer Support
                </h3>

                <p className="mt-1 text-gray-500">
                  Monday – Saturday
                </p>

                <p className="text-gray-500">
                  10:00 AM – 8:00 PM
                </p>
              </div>

            </div>

            {/* Social */}
            <div className="mt-10 pt-8 border-t border-[#eee4e1]">

              <p className="text-sm text-gray-500">
                Follow SBJ on Instagram
              </p>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 text-[#8C6F68] font-medium hover:underline"
              >
                @SkincareByJannah
              </a>

            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl border border-[#eee4e1] p-8 sm:p-10">

            <h2 className="text-3xl font-serif text-[#5D4843]">
              Send us a message
            </h2>

            <form className="mt-8 space-y-5">

              {/* Name */}
              <div>

                <label className="block text-sm font-medium text-[#5D4843] mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none focus:border-[#8C6F68]"
                />

              </div>

              {/* Email */}
              <div>

                <label className="block text-sm font-medium text-[#5D4843] mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none focus:border-[#8C6F68]"
                />

              </div>

              {/* Subject */}
              <div>

                <label className="block text-sm font-medium text-[#5D4843] mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none focus:border-[#8C6F68]"
                />

              </div>

              {/* Message */}
              <div>

                <label className="block text-sm font-medium text-[#5D4843] mb-2">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none focus:border-[#8C6F68] resize-none"
                />

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#8C6F68] text-white rounded-full py-3.5 flex items-center justify-center gap-2 hover:bg-[#705650] transition"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;