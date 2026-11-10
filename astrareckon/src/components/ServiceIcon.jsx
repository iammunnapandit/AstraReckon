import { IconCode, IconDevices, IconLayers, IconWorkflow, Sparkle } from './Icons'

// One line icon per core service area, keyed by the service slug in content.js
const ICONS = {
  'custom-business-software': IconCode,
  'dynamics-365fo': IconLayers,
  'system-integration': IconLayers,
  'business-automation': IconWorkflow,
  'web-mobile-applications': IconDevices,
  'ai-whatsapp-automation': Sparkle,
}

export default function ServiceIcon({ slug, className = 'icon' }) {
  const Icon = ICONS[slug] ?? IconCode
  return <Icon className={className} />
}
