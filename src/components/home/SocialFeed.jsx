import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

/*
 * "Stay Connected": GBU's official social media accounts, in the same card design as the
 * NSS page's "Social Media Hub" (components/nss/NSSSocialMedia.jsx): platform tile, name,
 * handle and a "Connect on ..." button that opens the account in a new tab.
 */

const ACCOUNTS = [
  {
    platform: "Facebook",
    url: "https://www.facebook.com/gbugrnoida.dic/",
    logo: "/assets/social%20media/facebook.webp",
  },
  {
    platform: "Instagram",
    url: "https://www.instagram.com/gbugrnoida/",
    logo: "/assets/social%20media/Instagram.webp",
  },
  {
    platform: "YouTube",
    url: "https://www.youtube.com/channel/UCOfkhzLuMRTfqSKMFr9LBCA",
    logo: "/assets/social%20media/Youtube.webp",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/school/gautam-buddha-university/",
    logo: "/assets/social%20media/Linkedin.webp",
  },
  {
    platform: "Twitter / X",
    url: "https://x.com/gbugrnoida",
    logo: "/assets/social%20media/x%20twitter.avif",
  },
];

/*
 * Card sizes follow the card's own width (container queries on the <li>):
 *   260px and wider: the NSS card exactly (p-6, 14px "Connect on ..." button);
 *   232-259px (five in a row): p-5 and 13px button text, so the label stays on one line;
 *   narrower (two per row on phones): p-4, smaller tile, the button just says "Connect".
 */
const AccountCard = ({ account, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.4, delay: index * 0.06 }}
    className="group flex h-full flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl @min-[14.5rem]:p-5 @min-[16.25rem]:p-6"
  >
    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2 shadow-md ring-1 ring-slate-200/70 transition-transform duration-300 group-hover:scale-105 @min-[14.5rem]:mb-4 @min-[14.5rem]:h-16 @min-[14.5rem]:w-16 @min-[14.5rem]:p-2.5">
      <img
        src={account.logo}
        alt={account.platform}
        loading="lazy"
        className="h-full w-full rounded-xl object-contain"
      />
    </div>
    <h3 className="mb-4 text-lg font-bold text-slate-900 @min-[14.5rem]:mb-6 @min-[14.5rem]:text-xl">{account.platform}</h3>
    <a
      href={account.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Connect on ${account.platform} (opens in a new tab)`}
      className="mt-auto inline-flex w-full items-center justify-center whitespace-nowrap rounded-xl bg-blue-600 px-3 py-2 text-[13px] font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02] hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 @min-[14.5rem]:py-2.5 @min-[16.25rem]:px-4 @min-[16.25rem]:text-sm"
    >
      <ExternalLink className="mr-2 h-4 w-4 shrink-0" />
      Connect<span className="hidden @min-[14.5rem]:inline">&nbsp;on {account.platform}</span>
    </a>
  </motion.div>
);

const SocialFeed = () => (
  <section className="border-t border-slate-100 bg-slate-50 py-8 md:py-10" aria-labelledby="social-heading">
    <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
      <div className="mb-6 text-center md:mb-8">
        <h2 id="social-heading" className="text-3xl md:text-4xl font-bold text-blue-800">
          Stay Connected
        </h2>
      </div>

      {/* Five cards: one row from 1366px, 3 + 2 on laptops, 2 + 2 + 1 on tablets and phones; last row centred */}
      <ul className="flex flex-wrap justify-center gap-4 sm:gap-6 wide:gap-5" aria-label="GBU on social media">
        {ACCOUNTS.map((account, index) => (
          <li
            key={account.platform}
            className="@container w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] wide:w-[calc(20%-1rem)]"
          >
            <AccountCard account={account} index={index} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default SocialFeed;
