// Envuelve un elemento para que aparezca con animación al entrar en pantalla.
// `i` = posición dentro de su grupo (escalona la aparición, efecto cascada).
export default function Reveal({ as: Tag = 'div', i = 0, variant = '', className = '', children, ...rest }) {
  return (
    <Tag
      className={`reveal ${variant ? `reveal--${variant}` : ''} ${className}`.trim()}
      style={{ '--i': i % 5 }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
