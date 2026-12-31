/** Thumbnails shown when an external case study link is hovered or focused, keyed by the exact URL. */
export interface ExternalPreview {
  image: string
  source: string
  title: string
}

const IMG = '/assets/img/link-previews'

export const externalPreviews: Record<string, ExternalPreview> = {
  'https://www.nutanix.com/tech-center/blog/prism-central-resilience': {
    image: `${IMG}/nutanix-prism-central-resilience.webp`,
    source: 'Nutanix Tech Center',
    title: 'Prism Central Resilience',
  },
  'https://www.nutanix.com/blog/enhanced-backup-and-restore-for-nutanix-prism': {
    image: `${IMG}/nutanix-enhanced-backup-restore.webp`,
    source: 'Nutanix Blog',
    title: 'Enhanced Backup and Restore for Nutanix Prism',
  },
  'https://mikedent.io/post/2026/7/prism-central-backup-pcbr/': {
    image: `${IMG}/mikedent-pcbr-deep-dive.webp`,
    source: 'mikedent.io',
    title: 'Prism Central Backup with PCBR: A Deep Dive',
  },
  'https://www.vmwaremine.com/2018/10/23/nutanix-prism-central-scale-out/': {
    image: `${IMG}/vmwaremine-scale-out.webp`,
    source: 'vmwaremine.com',
    title: 'Nutanix Prism Central scale out',
  },
  'https://next.nutanix.com/how-it-works-22/scaling-out-prism-central-across-nutanix-clusters-in-a-metro-config-40675': {
    image: `${IMG}/nutanix-community-scale-out.webp`,
    source: 'Nutanix Community',
    title: 'Scaling out Prism Central across Nutanix clusters in a Metro config',
  },
}
