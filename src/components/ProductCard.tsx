import styled from '@emotion/styled'
import {
  IconDot3HorizontalChatbubbleLeftLine,
  IconHeartLine,
} from '@karrotmarket/react-monochrome-icon'
import { formatPrice, type Product } from '../data/products'

const Card = styled.article`
  display: flex;
  gap: 16px;
  padding: 16px;
  cursor: pointer;

  &:active {
    background: var(--seed-color-bg-neutral-weak-pressed, rgba(0, 0, 0, 0.04));
  }

  & + & {
    border-top: 1px solid var(--seed-color-stroke-neutral-muted);
  }
`

const Thumbnail = styled.div<{ gradient: string }>`
  flex-shrink: 0;
  width: 108px;
  height: 108px;
  border-radius: 8px;
  border: 1px solid var(--seed-color-stroke-neutral-muted);
  background: ${({ gradient }) => gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44px;
`

const Info = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
`

const Title = styled.h2`
  margin: 0;
  font-size: var(--seed-font-size-t5);
  line-height: var(--seed-line-height-t5);
  font-weight: var(--seed-font-weight-regular);
  color: var(--seed-color-fg-neutral);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`

const Meta = styled.p`
  margin: 4px 0 0;
  font-size: var(--seed-font-size-t3);
  line-height: var(--seed-line-height-t3);
  color: var(--seed-color-fg-neutral-subtle);
`

const Price = styled.p`
  margin: 4px 0 0;
  font-size: var(--seed-font-size-t6);
  line-height: var(--seed-line-height-t6);
  font-weight: var(--seed-font-weight-bold);
  color: var(--seed-color-fg-neutral);
`

const Reactions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: auto;
  font-size: var(--seed-font-size-t3);
  line-height: var(--seed-line-height-t3);
  color: var(--seed-color-fg-neutral-subtle);
`

const Reaction = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
`

interface ProductCardProps {
  product: Product
  onClick: () => void
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <Card onClick={onClick}>
      <Thumbnail gradient={product.gradient} aria-hidden>
        {product.emoji}
      </Thumbnail>
      <Info>
        <Title>{product.title}</Title>
        <Meta>
          {product.location} · {product.postedAt}
        </Meta>
        <Price>{formatPrice(product.price)}</Price>
        <Reactions>
          {product.chats > 0 && (
            <Reaction>
              <IconDot3HorizontalChatbubbleLeftLine width={16} height={16} />
              {product.chats}
            </Reaction>
          )}
          {product.likes > 0 && (
            <Reaction>
              <IconHeartLine width={16} height={16} />
              {product.likes}
            </Reaction>
          )}
        </Reactions>
      </Info>
    </Card>
  )
}
