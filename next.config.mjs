import withMDX from '@next/mdx'

const isGithubActions = process.env.GITHUB_ACTIONS || false;

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    basePath: isGithubActions ? '/Portfoliov2' : '',
    images: {
        unoptimized: true,
    },
    pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
};

export default withMDX()(nextConfig)