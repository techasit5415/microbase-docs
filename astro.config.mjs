import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightVersions from 'starlight-versions';

export default defineConfig({
	site: 'https://microbase.bornzi.com',
	integrations: [
		starlight({
			plugins: [
				starlightVersions({
					current: { label: 'v0.14 (Latest)' },
					versions: [
						{ slug: '0.13', label: 'v0.13' },
						{ slug: '0.12', label: 'v0.12' },
					],
				}),
			],
			title: 'Microbase',
			description: 'Single-binary Backend-as-a-Service powered by Go, PostgreSQL + pgvector, and an embedded Svelte 5 Admin UI.',
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'English',
					lang: 'en',
				},
				th: {
					label: 'ภาษาไทย',
					lang: 'th',
				},
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/techasit5415/microbase',
				},
			],
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'link',
					attrs: {
						rel: 'preconnect',
						href: 'https://fonts.googleapis.com',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'preconnect',
						href: 'https://fonts.gstatic.com',
						crossorigin: '',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap',
					},
				},
			],
			sidebar: [
				{
					label: 'Getting Started',
					translations: { th: 'เริ่มต้นใช้งาน' },
					items: [
						{ label: 'Installation & Quick Start', translations: { th: 'การติดตั้งและเริ่มต้นเร็ว' }, slug: 'guides/installation' },
						{ label: 'Configuration (microbase.conf)', translations: { th: 'การตั้งค่า microbase.conf' }, slug: 'guides/configuration' },
						{ label: 'Deployment (Docker & systemd)', translations: { th: 'การ Deploy (Docker & systemd)' }, slug: 'guides/deployment' },
						{ label: 'Admin Dashboard (/_/)', translations: { th: 'หน้า Admin Dashboard (/_/)' }, slug: 'guides/admin-ui' },
						{ label: 'Self-Update & Dry-Run', translations: { th: 'การอัปเดตเวอร์ชันและ Dry-Run' }, slug: 'guides/self-update' },
					],
				},
				{
					label: 'Database & Data',
					translations: { th: 'ฐานข้อมูลและข้อมูล' },
					items: [
						{ label: 'Collections & Field Types', translations: { th: 'Collections และชนิดฟิลด์' }, slug: 'data/collections' },
						{ label: 'Querying, Filtering & Sorting', translations: { th: 'การ Query, กรอง และเรียงข้อมูล' }, slug: 'data/querying' },
						{ label: 'Vector Search (pgvector)', translations: { th: 'ค้นหา Vector (pgvector)' }, slug: 'data/vector-search' },
						{ label: 'Realtime (SSE)', translations: { th: 'Realtime (SSE)' }, slug: 'data/realtime' },
						{ label: 'Batch API', translations: { th: 'Batch API' }, slug: 'data/batch-api' },
					],
				},
				{
					label: 'Security & Auth',
					translations: { th: 'ความปลอดภัยและ Auth' },
					items: [
						{ label: 'API Rules & Access Control', translations: { th: 'API Rules และการควบคุมสิทธิ์' }, slug: 'security/api-rules' },
						{ label: 'Authentication, JWT & OTP', translations: { th: 'Authentication, JWT และ OTP' }, slug: 'security/authentication' },
						{ label: 'OAuth2 & OIDC Providers', translations: { th: 'OAuth2 และ OIDC' }, slug: 'security/oauth-oidc' },
						{ label: 'Hardening & Encryption at Rest', translations: { th: 'ความปลอดภัยและการเข้ารหัส' }, slug: 'security/hardening' },
					],
				},
				{
					label: 'Operations & Automation',
					translations: { th: 'การใช้งานจริงและระบบอัตโนมัติ' },
					items: [
						{ label: 'Files Storage (Local & S3)', translations: { th: 'ระบบจัดเก็บไฟล์ (Local & S3)' }, slug: 'ops/storage' },
						{ label: 'Redis Cache & Rate Limits', translations: { th: 'Redis Cache และ Rate Limits' }, slug: 'ops/redis-cache' },
						{ label: 'Mail Settings (SMTP)', translations: { th: 'การส่งอีเมล (SMTP)' }, slug: 'ops/mail-smtp' },
						{ label: 'Webhooks & Cron Jobs', translations: { th: 'Webhooks และ Cron Jobs' }, slug: 'ops/webhooks-crons' },
						{ label: 'Backups & Restore', translations: { th: 'การสำรองและกู้คืนข้อมูล' }, slug: 'ops/backups' },
					],
				},
				{
					label: 'Developer Tools & Reference',
					translations: { th: 'เครื่องมือพัฒนาและอ้างอิง' },
					items: [
						{ label: 'CLI Commands & Flags', translations: { th: 'คำสั่ง CLI และ Flags' }, slug: 'dev/cli' },
						{ label: 'File-Based Migrations', translations: { th: 'File-Based Migrations' }, slug: 'dev/migrations' },
						{ label: 'JavaScript Hooks (mb_hooks)', translations: { th: 'JavaScript Hooks (mb_hooks)' }, slug: 'dev/js-hooks' },
						{ label: 'TypeScript / JS SDK', translations: { th: 'TypeScript / JS SDK' }, slug: 'dev/sdk' },
						{ label: 'REST API Reference', translations: { th: 'REST API Reference' }, slug: 'reference/api-reference' },
					],
				},
			],
		}),
	],
});
