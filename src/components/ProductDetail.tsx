import { useState } from 'react'
import styled from '@emotion/styled'
import {
  IconAndroidshareLine,
  IconArrowLeftLine,
  IconDot3VerticalLine,
  IconHeartFill,
  IconHeartLine,
} from '@karrotmarket/react-monochrome-icon'
import { ActionButton } from 'seed-design/ui/action-button'
import { Avatar } from 'seed-design/ui/avatar'
import { IdentityPlaceholder } from 'seed-design/ui/identity-placeholder'
import { MannerTempBadge } from 'seed-design/ui/manner-temp-badge'
import { formatPrice, type Product } from '../data/products'

const Page = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--seed-color-bg-layer-default);
`

const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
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

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
`

const Scroll = styled.div`
  flex: 1;
  overflow-y: auto;
`

const Hero = styled.div<{ gradient: string }>`
  aspect-ratio: 1 / 1;
  background: ${({ gradient }) => gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 120px;
`

const SellerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid var(--seed-color-stroke-neutral-muted);
`

const SellerInfo = styled.div`
  flex: 1;
  min-width: 0;
`

const SellerName = styled.p`
  margin: 0;
  font-size: var(--seed-font-size-t5);
  line-height: var(--seed-line-height-t5);
  font-weight: var(--seed-font-weight-bold);
  color: var(--seed-color-fg-neutral);
`

const SellerLocation = styled.p`
  margin: 0;
  font-size: var(--seed-font-size-t3);
  line-height: var(--seed-line-height-t3);
  color: var(--seed-color-fg-neutral-subtle);
`

const Body = styled.section`
  padding: 20px 16px 32px;
`

const Title = styled.h1`
  margin: 0;
  font-size: var(--seed-font-size-t7);
  line-height: var(--seed-line-height-t7);
  font-weight: var(--seed-font-weight-bold);
  color: var(--seed-color-fg-neutral);
`

const Meta = styled.p`
  margin: 8px 0 0;
  font-size: var(--seed-font-size-t3);
  line-height: var(--seed-line-height-t3);
  color: var(--seed-color-fg-neutral-subtle);
`

const Description = styled.p`
  margin: 20px 0 0;
  font-size: var(--seed-font-size-t5);
  line-height: var(--seed-line-height-t5);
  color: var(--seed-color-fg-neutral);
  white-space: pre-line;
`

const Stats = styled.p`
  margin: 24px 0 0;
  font-size: var(--seed-font-size-t3);
  line-height: var(--seed-line-height-t3);
  color: var(--seed-color-fg-neutral-subtle);
`

const BottomBar = styled.footer`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--seed-color-stroke-neutral-muted);
  background: var(--seed-color-bg-layer-default);
`

const LikeButton = styled.button<{ liked: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  padding-left: 0;
  border: none;
  border-right: 1px solid var(--seed-color-stroke-neutral-muted);
  padding-right: 16px;
  border-radius: 0;
  background: none;
  cursor: pointer;
  color: ${({ liked }) =>
    liked ? 'var(--seed-color-fg-brand, #ff6f0f)' : 'var(--seed-color-fg-neutral-subtle)'};
`

const PriceBlock = styled.div`
  flex: 1;
`

const Price = styled.p`
  margin: 0;
  font-size: var(--seed-font-size-t6);
  line-height: var(--seed-line-height-t6);
  font-weight: var(--seed-font-weight-bold);
  color: var(--seed-color-fg-neutral);
`

const PriceHint = styled.p`
  margin: 0;
  font-size: var(--seed-font-size-t2);
  line-height: var(--seed-line-height-t2);
  color: var(--seed-color-fg-neutral-subtle);
`

interface ProductDetailProps {
  product: Product
  onBack: () => void
}

export function ProductDetail({ product, onBack }: ProductDetailProps) {
  const [liked, setLiked] = useState(false)
  const likes = product.likes + (liked ? 1 : 0)

  return (
    <Page>
      <TopBar>
        <IconButton aria-label="뒤로 가기" onClick={onBack}>
          <IconArrowLeftLine width={24} height={24} />
        </IconButton>
        <TopBarActions>
          <IconButton aria-label="공유">
            <IconAndroidshareLine width={24} height={24} />
          </IconButton>
          <IconButton aria-label="더보기">
            <IconDot3VerticalLine width={24} height={24} />
          </IconButton>
        </TopBarActions>
      </TopBar>
      <Scroll>
        <Hero gradient={product.gradient} aria-hidden>
          {product.emoji}
        </Hero>
        <SellerRow>
          <Avatar size="48" fallback={<IdentityPlaceholder identity="person" />} />
          <SellerInfo>
            <SellerName>{product.seller.name}</SellerName>
            <SellerLocation>{product.seller.location}</SellerLocation>
          </SellerInfo>
          <MannerTempBadge temperature={product.seller.temperature} />
        </SellerRow>
        <Body>
          <Title>{product.title}</Title>
          <Meta>
            {product.category} · {product.postedAt}
          </Meta>
          <Description>{product.description}</Description>
          <Stats>
            채팅 {product.chats} · 관심 {likes} · 조회 {product.views}
          </Stats>
        </Body>
      </Scroll>
      <BottomBar>
        <LikeButton
          liked={liked}
          aria-label={liked ? '관심 해제' : '관심'}
          aria-pressed={liked}
          onClick={() => setLiked((prev) => !prev)}
        >
          {liked ? (
            <IconHeartFill width={26} height={26} />
          ) : (
            <IconHeartLine width={26} height={26} />
          )}
        </LikeButton>
        <PriceBlock>
          <Price>{formatPrice(product.price)}</Price>
          <PriceHint>가격 제안 불가</PriceHint>
        </PriceBlock>
        <ActionButton size="medium">채팅하기</ActionButton>
      </BottomBar>
    </Page>
  )
}
