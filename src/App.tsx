import { useState } from 'react'
import styled from '@emotion/styled'
import { IconPlusLine } from '@karrotmarket/react-monochrome-icon'
import { PrefixIcon } from '@seed-design/react'
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from 'seed-design/ui/chip-tabs'
import { ContextualFloatingButton } from 'seed-design/ui/contextual-floating-button'
import { AppBar } from './components/AppBar'
import { BottomNav } from './components/BottomNav'
import { ProductCard } from './components/ProductCard'
import { ProductDetail } from './components/ProductDetail'
import { CATEGORIES, PRODUCTS, type Product } from './data/products'

const Frame = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  max-width: 480px;
  height: 100dvh;
  margin: 0 auto;
  background: var(--seed-color-bg-layer-default);
  border-left: 1px solid var(--seed-color-stroke-neutral-muted);
  border-right: 1px solid var(--seed-color-stroke-neutral-muted);
`

const CategoryBar = styled.div`
  padding: 4px 16px 12px;
  border-bottom: 1px solid var(--seed-color-stroke-neutral-muted);
`

const Feed = styled.main`
  flex: 1;
  overflow-y: auto;
`

const EmptyMessage = styled.p`
  padding: 48px 16px;
  text-align: center;
  font-size: var(--seed-font-size-t4);
  line-height: var(--seed-line-height-t4);
  color: var(--seed-color-fg-neutral-subtle);
`

const FabWrapper = styled.div`
  position: absolute;
  right: 16px;
  bottom: 76px;
`

const ALL = '전체'

export default function App() {
  const [category, setCategory] = useState(ALL)
  const [activeTab, setActiveTab] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const products =
    category === ALL ? PRODUCTS : PRODUCTS.filter((product) => product.category === category)

  if (selectedProduct) {
    return (
      <Frame>
        <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} />
      </Frame>
    )
  }

  return (
    <Frame>
      <AppBar />
      <CategoryBar>
        <ChipTabsRoot variant="neutralSolid" value={category} onValueChange={setCategory}>
          <ChipTabsList>
            <ChipTabsTrigger value={ALL}>{ALL}</ChipTabsTrigger>
            {CATEGORIES.map((name) => (
              <ChipTabsTrigger key={name} value={name}>
                {name}
              </ChipTabsTrigger>
            ))}
          </ChipTabsList>
        </ChipTabsRoot>
      </CategoryBar>
      <Feed>
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))
        ) : (
          <EmptyMessage>등록된 매물이 없어요.</EmptyMessage>
        )}
      </Feed>
      <FabWrapper>
        <ContextualFloatingButton variant="solid">
          <PrefixIcon svg={<IconPlusLine />} />
          글쓰기
        </ContextualFloatingButton>
      </FabWrapper>
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </Frame>
  )
}
