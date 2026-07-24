import styled from '@emotion/styled'
import type { ComponentType, SVGProps } from 'react'
import {
  IconArticleFill,
  IconArticleLine,
  IconDot3HorizontalChatbubbleLeftFill,
  IconDot3HorizontalChatbubbleLeftLine,
  IconHouseFill,
  IconHouseLine,
  IconPersonFill,
  IconPersonLine,
} from '@karrotmarket/react-monochrome-icon'

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

interface NavItem {
  key: string
  label: string
  icon: IconComponent
  activeIcon: IconComponent
}

const NAV_ITEMS: NavItem[] = [
  { key: 'home', label: '홈', icon: IconHouseLine, activeIcon: IconHouseFill },
  { key: 'community', label: '동네생활', icon: IconArticleLine, activeIcon: IconArticleFill },
  {
    key: 'chat',
    label: '채팅',
    icon: IconDot3HorizontalChatbubbleLeftLine,
    activeIcon: IconDot3HorizontalChatbubbleLeftFill,
  },
  { key: 'my', label: '나의당근', icon: IconPersonLine, activeIcon: IconPersonFill },
]

const Nav = styled.nav`
  display: flex;
  border-top: 1px solid var(--seed-color-stroke-neutral-muted);
  background: var(--seed-color-bg-layer-default);
  padding-bottom: env(safe-area-inset-bottom);
`

const Tab = styled.button<{ active: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 0 6px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: var(--seed-font-size-t2);
  line-height: var(--seed-line-height-t2);
  color: ${({ active }) =>
    active ? 'var(--seed-color-fg-neutral)' : 'var(--seed-color-fg-neutral-subtle)'};
  font-weight: ${({ active }) =>
    active ? 'var(--seed-font-weight-bold)' : 'var(--seed-font-weight-regular)'};
`

interface BottomNavProps {
  active: string
  onChange: (key: string) => void
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <Nav>
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.key
        const Icon = isActive ? item.activeIcon : item.icon
        return (
          <Tab key={item.key} active={isActive} onClick={() => onChange(item.key)}>
            <Icon width={24} height={24} />
            {item.label}
          </Tab>
        )
      })}
    </Nav>
  )
}
