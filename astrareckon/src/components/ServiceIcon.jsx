import { IconCode, IconLayers, IconWorkflow } from './Icons'
import customSoftwareIcon from '../assets/icons/services/custom-software.png'
import dynamics365foIcon from '../assets/icons/services/dynamics-365fo.png'
import mobileApplicationsIcon from '../assets/icons/services/mobile-applications.png'
import aiAutomationIcon from '../assets/icons/services/ai-automation.png'

const IMAGE_ICONS = {
  'custom-business-software': customSoftwareIcon,
  'dynamics-365fo': dynamics365foIcon,
  'web-mobile-applications': mobileApplicationsIcon,
  'ai-whatsapp-automation': aiAutomationIcon,
}

// Use the supplied artwork where available; keep simple line icons for the other service areas.
const ICONS = {
  'system-integration': IconLayers,
  'business-automation': IconWorkflow,
}

export default function ServiceIcon({ slug, className = 'icon' }) {
  const image = IMAGE_ICONS[slug]
  if (image) {
    return <img className={`${className} service-icon-image`} src={image} alt="" aria-hidden="true" />
  }

  const Icon = ICONS[slug] ?? IconCode
  return <Icon className={className} />
}
