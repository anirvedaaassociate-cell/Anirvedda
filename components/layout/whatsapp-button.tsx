import { CONTACT, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";

export function WhatsAppButton() {
  const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat with us on WhatsApp"
      aria-label="Chat with Anirvedaa Associate LLP on WhatsApp"
      className="group fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:bottom-8 sm:right-8"
    >
      <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7" aria-hidden="true">
        <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.44.7 4.72 1.92 6.66L4 29l7.55-1.97A11.93 11.93 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.7c-2.04 0-3.94-.6-5.53-1.63l-.4-.25-4.42 1.15 1.18-4.3-.26-.44A9.66 9.66 0 0 1 6.3 15c0-5.35 4.36-9.7 9.7-9.7 5.35 0 9.7 4.35 9.7 9.7 0 5.35-4.35 9.7-9.7 9.7Zm5.31-7.27c-.29-.15-1.73-.86-2-.96-.27-.1-.46-.15-.66.14-.2.29-.75.96-.92 1.15-.17.2-.34.22-.63.07-.29-.14-1.22-.45-2.32-1.43-.86-.76-1.44-1.7-1.61-1.99-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.03-.51-.09-.15-.63-1.53-.86-2.1-.23-.55-.47-.47-.65-.48h-.55c-.19 0-.5.07-.76.37-.27.29-1.02 1-1.02 2.44s1.05 2.83 1.2 3.02c.15.2 2.06 3.14 5 4.28 2.4.94 2.89.75 3.41.7.52-.05 1.73-.71 1.97-1.4.24-.68.24-1.27.17-1.4-.07-.13-.27-.2-.56-.35Z" />
      </svg>
      <span className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm bg-primary-dark px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 hidden sm:block">
        Chat with us
      </span>
    </a>
  );
}
