import { CodeIcon } from '@phosphor-icons/react/Code'
import { CpuIcon } from '@phosphor-icons/react/Cpu'
import { CubeIcon } from '@phosphor-icons/react/Cube'
import { DeviceMobileIcon } from '@phosphor-icons/react/DeviceMobile'
import { FlowArrowIcon } from '@phosphor-icons/react/FlowArrow'
import { MegaphoneIcon } from '@phosphor-icons/react/Megaphone'
import { TreeStructureIcon } from '@phosphor-icons/react/TreeStructure'

const ICONS = {
  'custom-business-software': CodeIcon,
  'dynamics-365fo': CubeIcon,
  'system-integration': TreeStructureIcon,
  'business-automation': FlowArrowIcon,
  'web-mobile-applications': DeviceMobileIcon,
  'ai-whatsapp-automation': CpuIcon,
  'social-media-marketing': MegaphoneIcon,
}

export default function ServiceIcon({ slug, className = 'icon' }) {
  const Icon = ICONS[slug] ?? CodeIcon
  return <Icon className={className} weight="duotone" aria-hidden="true" />
}
