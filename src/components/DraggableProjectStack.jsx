import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../animations/gsap'

const stackPositions = [
  { x: 0, y: 0, rotation: 5 },
  { x: 26, y: 18, rotation: -4 },
  { x: 52, y: 36, rotation: 3 },
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function DraggableProjectStack({ projects, className = 'hero-stack' }) {
  const stackRef = useRef(null)
  const cardsRef = useRef(new Map())
  const orderRef = useRef(projects.map((project) => project.id))
  const dragRef = useRef(null)
  const animationRef = useRef(null)
  const animatingRef = useRef(false)
  const reducedMotionRef = useRef(false)
  const suppressClickUntilRef = useRef(0)
  const [order, setOrder] = useState(() => projects.map((project) => project.id))
  const [draggingId, setDraggingId] = useState(null)

  useLayoutEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cards = cardsRef.current
    reducedMotionRef.current = motionPreference.matches

    const context = gsap.context(() => {
      orderRef.current.forEach((projectId, slot) => {
        const card = cards.get(projectId)
        const visual = card?.querySelector('.hero-stack-card-visual')
        if (visual) gsap.set(visual, { ...stackPositions[slot], scale: 1, opacity: 1 })
      })
    }, stackRef)

    const updateMotionPreference = (event) => {
      reducedMotionRef.current = event.matches
      if (event.matches) animationRef.current?.progress(1)
    }

    motionPreference.addEventListener('change', updateMotionPreference)

    return () => {
      motionPreference.removeEventListener('change', updateMotionPreference)
      animationRef.current?.kill()
      cards.forEach((card) => {
        const visual = card.querySelector('.hero-stack-card-visual')
        if (visual) gsap.killTweensOf(visual)
      })
      context.revert()
    }
  }, [])

  function getVisual(projectId) {
    return cardsRef.current.get(projectId)?.querySelector('.hero-stack-card-visual')
  }

  function updateOrder(nextOrder) {
    orderRef.current = nextOrder
    setOrder(nextOrder)
    nextOrder.forEach((projectId, slot) => {
      const card = cardsRef.current.get(projectId)
      if (card) card.style.zIndex = String(3 - slot)
    })
  }

  function cycleStack(drag = null) {
    if (animatingRef.current) return

    const currentOrder = orderRef.current
    const [frontId, middleId, backId] = currentOrder
    const nextOrder = [middleId, backId, frontId]
    const front = getVisual(frontId)
    const middle = getVisual(middleId)
    const back = getVisual(backId)
    if (!front || !middle || !back) return

    const currentX = Number(gsap.getProperty(front, 'x')) || 0
    const currentY = Number(gsap.getProperty(front, 'y')) || 0
    const currentRotation = Number(gsap.getProperty(front, 'rotation')) || stackPositions[0].rotation

    animatingRef.current = true

    if (reducedMotionRef.current) {
      updateOrder(nextOrder)
      nextOrder.forEach((projectId, slot) => {
        const visual = getVisual(projectId)
        if (visual) gsap.set(visual, { ...stackPositions[slot], scale: 1, opacity: 1 })
      })
      animatingRef.current = false
      return
    }

    const offsetX = drag?.offsetX ?? 0
    const offsetY = drag?.offsetY ?? 0
    const velocityX = drag?.velocityX ?? 0
    const velocityY = drag?.velocityY ?? 0
    const directionLength = Math.hypot(offsetX, offsetY) || Math.hypot(velocityX, velocityY) || 1
    const directionX = offsetX || velocityX || 1
    const directionY = offsetY || velocityY
    const exitX = currentX + (offsetX || 0) + (directionX / directionLength) * 170
    const exitY = currentY + (offsetY || 0) + (directionY / directionLength) * 170
    const exitRotation = currentRotation + clamp((offsetX + velocityX * 70) * 0.035, -18, 18)

    const timeline = gsap.timeline({
      onComplete: () => {
        nextOrder.forEach((projectId, slot) => {
          const visual = getVisual(projectId)
          if (visual) gsap.set(visual, { ...stackPositions[slot], scale: 1, opacity: 1 })
        })
        animatingRef.current = false
        animationRef.current = null
      },
    })
    animationRef.current = timeline

    timeline
      .to(front, {
        x: exitX,
        y: exitY,
        rotation: exitRotation,
        scale: 0.96,
        opacity: 0.85,
        duration: 0.24,
        ease: 'power2.in',
      })
      .call(() => updateOrder(nextOrder))
      .to(front, {
        ...stackPositions[2],
        scale: 1,
        opacity: 1,
        duration: 0.58,
        ease: 'power3.out',
      })
      .to(middle, {
        ...stackPositions[0],
        duration: 0.62,
        ease: 'power3.inOut',
      }, '<')
      .to(back, {
        ...stackPositions[1],
        duration: 0.62,
        ease: 'power3.inOut',
      }, '<')
  }

  function handlePointerDown(event, projectId) {
    if (orderRef.current[0] !== projectId || animatingRef.current) return
    if (event.pointerType === 'mouse' && event.button !== 0) return

    event.preventDefault()
    const visual = getVisual(projectId)
    if (!visual) return

    const position = stackPositions[0]
    const now = performance.now()
    gsap.killTweensOf(visual)
    event.currentTarget.setPointerCapture(event.pointerId)

    dragRef.current = {
      projectId,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: now,
      velocityX: 0,
      velocityY: 0,
      offsetX: 0,
      offsetY: 0,
      baseX: Number(gsap.getProperty(visual, 'x')) || position.x,
      baseY: Number(gsap.getProperty(visual, 'y')) || position.y,
      baseRotation: Number(gsap.getProperty(visual, 'rotation')) || position.rotation,
      moved: false,
      visual,
      quickX: gsap.quickTo(visual, 'x', { duration: 0.14, ease: 'power3.out' }),
      quickY: gsap.quickTo(visual, 'y', { duration: 0.14, ease: 'power3.out' }),
      quickRotation: gsap.quickTo(visual, 'rotation', { duration: 0.18, ease: 'power3.out' }),
    }
    setDraggingId(projectId)
  }

  function handlePointerMove(event) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    event.preventDefault()
    const now = performance.now()
    const elapsed = Math.max(1, now - drag.lastTime)
    const deltaX = event.clientX - drag.startX
    const deltaY = event.clientY - drag.startY

    drag.velocityX = (event.clientX - drag.lastX) / elapsed
    drag.velocityY = (event.clientY - drag.lastY) / elapsed
    drag.lastX = event.clientX
    drag.lastY = event.clientY
    drag.lastTime = now
    drag.offsetX = deltaX
    drag.offsetY = deltaY
    drag.moved ||= Math.hypot(deltaX, deltaY) > 5

    const rotation = drag.baseRotation + clamp(deltaX * 0.035 - deltaY * 0.012, -15, 15)
    if (reducedMotionRef.current) {
      gsap.set(drag.visual, { x: drag.baseX + deltaX, y: drag.baseY + deltaY, rotation })
    } else {
      drag.quickX(drag.baseX + deltaX)
      drag.quickY(drag.baseY + deltaY)
      drag.quickRotation(rotation)
    }
  }

  function handlePointerUp(event, cancelled = false) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    dragRef.current = null
    setDraggingId(null)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    if (cancelled) {
      gsap.killTweensOf(drag.visual)
      gsap.to(drag.visual, {
        ...stackPositions[0],
        scale: 1,
        duration: reducedMotionRef.current ? 0 : 0.36,
        ease: 'power3.out',
      })
      return
    }

    if (drag.moved) suppressClickUntilRef.current = Date.now() + 500

    const distance = Math.hypot(drag.offsetX, drag.offsetY)
    const speed = Math.hypot(drag.velocityX, drag.velocityY)
    if (drag.moved && (distance > 78 || speed > 0.65)) {
      cycleStack(drag)
      return
    }

    gsap.killTweensOf(drag.visual)
    gsap.to(drag.visual, {
      ...stackPositions[0],
      scale: 1,
      duration: reducedMotionRef.current ? 0 : 0.36,
      ease: 'power3.out',
    })
  }

  function handleClick(event, projectId) {
    if (event.detail > 0 && Date.now() < suppressClickUntilRef.current) return
    if (orderRef.current[0] === projectId) cycleStack()
  }

  return (
    <div className={className} ref={stackRef} role="group" aria-label="Featured project images">
      {projects.map((project) => {
        const slot = order.indexOf(project.id)
        const isActive = slot === 0
        const isDragging = draggingId === project.id

        return (
          <button
            className={`hero-stack-card${isActive ? ' is-active' : ''}${isDragging ? ' is-dragging' : ''}`}
            type="button"
            key={project.id}
            ref={(element) => {
              if (element) cardsRef.current.set(project.id, element)
              else cardsRef.current.delete(project.id)
            }}
            style={{ zIndex: 3 - slot }}
            aria-label={`${project.name}. Drag or activate to view the next project.`}
            aria-hidden={!isActive}
            tabIndex={isActive ? 0 : -1}
            draggable="false"
            onPointerDown={(event) => handlePointerDown(event, project.id)}
            onPointerMove={handlePointerMove}
            onPointerUp={(event) => handlePointerUp(event)}
            onPointerCancel={(event) => handlePointerUp(event, true)}
            onClick={(event) => handleClick(event, project.id)}
          >
            <span className="hero-stack-card-visual">
              <img src={project.image} alt="" draggable="false" />
              <span className="hero-stack-card-shade" />
              <span className="hero-stack-card-caption">
                <span>{project.category}</span>
                <strong>{project.name}</strong>
              </span>
              <span className="hero-stack-card-number" aria-hidden="true">
                0{slot + 1} / 03
              </span>
            </span>
          </button>
        )
      })}
      <p className="hero-stack-hint" aria-hidden="true">Drag to explore projects <span>↗</span></p>
    </div>
  )
}
