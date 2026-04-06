'use client'
import { useEffect, useRef } from 'react'

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let animId: number

    const init = async () => {
      const THREE = (await import('three')).default || await import('three')
      const canvas = canvasRef.current
      if (!canvas) return

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      camera.position.z = 30

      // Particles
      const particleCount = 1200
      const positions = new Float32Array(particleCount * 3)
      const colors = new Float32Array(particleCount * 3)
      const palette = [
        [0.49, 0.36, 0.75],
        [0.24, 0.81, 0.81],
        [0.96, 0.65, 0.14],
        [1, 1, 1],
      ]
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 120
        positions[i * 3 + 1] = (Math.random() - 0.5) * 120
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60
        const c = palette[Math.floor(Math.random() * palette.length)]
        const a = 0.3 + Math.random() * 0.7
        colors[i * 3] = c[0] * a
        colors[i * 3 + 1] = c[1] * a
        colors[i * 3 + 2] = c[2] * a
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      const mat = new THREE.PointsMaterial({ size: 0.3, vertexColors: true, transparent: true, opacity: 0.8, sizeAttenuation: true })
      const particles = new THREE.Points(geo, mat)
      scene.add(particles)

      // Floating shapes
      const makeShape = (g: THREE.BufferGeometry, color: number, x: number, y: number, z: number) => {
        const m = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.06 })
        const mesh = new THREE.Mesh(g, m)
        mesh.position.set(x, y, z)
        scene.add(mesh)
        return mesh
      }
      const floaters = [
        makeShape(new THREE.IcosahedronGeometry(8, 1), 0x7c5cbf, -20, 10, -10),
        makeShape(new THREE.OctahedronGeometry(5, 0), 0x3ecfcf, 20, -8, -5),
        makeShape(new THREE.TorusGeometry(6, 1.5, 8, 20), 0xf5a623, 0, -15, -15),
        makeShape(new THREE.IcosahedronGeometry(4, 0), 0x3ecfcf, 15, 12, -8),
      ]
      const speeds = floaters.map(() => ({
        x: (Math.random() - 0.5) * 0.003,
        y: (Math.random() - 0.5) * 0.003,
        z: (Math.random() - 0.5) * 0.002,
      }))

      let scrollY = 0, mouseX = 0, mouseY = 0, t = 0
      const onScroll = () => { scrollY = window.scrollY }
      const onMouse = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2
        mouseY = -(e.clientY / window.innerHeight - 0.5) * 2
      }
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('scroll', onScroll)
      window.addEventListener('mousemove', onMouse)
      window.addEventListener('resize', onResize)

      const animate = () => {
        animId = requestAnimationFrame(animate)
        t += 0.003
        particles.rotation.y = t * 0.05 + mouseX * 0.05
        particles.rotation.x = mouseY * 0.03
        particles.position.y = -scrollY * 0.01
        floaters.forEach((f, i) => {
          f.rotation.x += speeds[i].x
          f.rotation.y += speeds[i].y
          f.rotation.z += speeds[i].z
          f.position.y += Math.sin(t + i) * 0.008
        })
        camera.position.x += (mouseX * 2 - camera.position.x) * 0.02
        camera.position.y += (mouseY * 1 - camera.position.y) * 0.02
        renderer.render(scene, camera)
      }
      animate()

      return () => {
        cancelAnimationFrame(animId)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('mousemove', onMouse)
        window.removeEventListener('resize', onResize)
      }
    }

    const cleanup = init()
    return () => { cleanup.then(fn => fn && fn()) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
    />
  )
}
