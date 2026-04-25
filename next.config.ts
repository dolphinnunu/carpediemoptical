import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Skip ESLint during builds to avoid rushstack patching issues
    ignoreDuringBuilds: true,
  },
};

export default withNextIntl(nextConfig);
