// Animation presets ใช้ร่วมกันทั้งเว็บ: <motion.div {...revealOnScroll} />
const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

export const revealOnLoad = { initial: 'hidden', animate: 'visible', variants: reveal }

export const revealOnScroll = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.15 },
  variants: reveal,
}
