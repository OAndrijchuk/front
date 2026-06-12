import { ReactComponent as ShoppingBagSVG } from '../../assets/images/svg/shopping-bag.svg'
import styles from './TariffBuyButton.module.scss'

interface TariffBuyButtonProps {
  onBuy?: () => void
  onCart?: () => void
}

export function TariffBuyButton({ onBuy, onCart }: TariffBuyButtonProps) {
  return (
    <div className={styles.root}>
      <button type="button" className={styles.buyButton} onClick={onBuy}>
        Купить
      </button>
      <button
        type="button"
        className={styles.cartButton}
        aria-label="Add to cart"
        onClick={onCart}
      >
        <ShoppingBagSVG className={styles.cartIcon} />
      </button>
    </div>
  )
}
