import styled from '@emotion/styled'
import {
  IconBellLine,
  IconChevronDownLine,
  IconMagnifyingglassLine,
} from '@karrotmarket/react-monochrome-icon'

const Bar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: var(--seed-color-bg-layer-default);
`

const LocationButton = styled.button`
  display: flex;
  align-items: center;
  gap: 2px;
  border: none;
  background: none;
  padding: 4px 0;
  cursor: pointer;
  font-size: var(--seed-font-size-t6);
  line-height: var(--seed-line-height-t6);
  font-weight: var(--seed-font-weight-bold);
  color: var(--seed-color-fg-neutral);
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`

const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  border-radius: 50%;
  cursor: pointer;
  color: var(--seed-color-fg-neutral);

  &:active {
    background: var(--seed-color-bg-neutral-weak-pressed, rgba(0, 0, 0, 0.06));
  }
`

export function AppBar() {
  return (
    <Bar>
      <LocationButton>
        역삼동
        <IconChevronDownLine width={18} height={18} />
      </LocationButton>
      <Actions>
        <IconButton aria-label="검색">
          <IconMagnifyingglassLine width={24} height={24} />
        </IconButton>
        <IconButton aria-label="알림">
          <IconBellLine width={24} height={24} />
        </IconButton>
      </Actions>
    </Bar>
  )
}
