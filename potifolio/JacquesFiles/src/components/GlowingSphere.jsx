import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const GlowingSphere = () => {
  const mountRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene()
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 5

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true 
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.toneMapping = THREE.ReinhardToneMapping
    
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement)
    }

    // Create glowing sphere
    const geometry = new THREE.SphereGeometry(1.5, 64, 64)
    
    // Emissive material for glow effect
    const material = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.5,
      metalness: 0.3,
      roughness: 0.4,
    })
    
    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)

    // Inner glow sphere (slightly smaller)
    const innerGeometry = new THREE.SphereGeometry(1.3, 64, 64)
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.3,
    })
    const innerSphere = new THREE.Mesh(innerGeometry, innerMaterial)
    scene.add(innerSphere)

    // Outer glow sphere
    const outerGeometry = new THREE.SphereGeometry(1.7, 64, 64)
    const outerMaterial = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.1,
    })
    const outerSphere = new THREE.Mesh(outerGeometry, outerMaterial)
    scene.add(outerSphere)

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0x7c3aed, 2, 50)
    pointLight1.position.set(5, 5, 5)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x4f46e5, 2, 50)
    pointLight2.position.set(-5, -5, 5)
    scene.add(pointLight2)

    // Mouse movement handler
    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    // Animation loop
    let animationId
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      // Continuous spinning
      sphere.rotation.x += 0.005
      sphere.rotation.y += 0.008

      innerSphere.rotation.x += 0.003
      innerSphere.rotation.y += 0.006

      outerSphere.rotation.x -= 0.002
      outerSphere.rotation.y -= 0.004

      // Mouse influence on rotation
      const targetRotationX = mouseRef.current.y * 0.5
      const targetRotationY = mouseRef.current.x * 0.5

      sphere.rotation.x += (targetRotationX - sphere.rotation.x) * 0.05
      sphere.rotation.y += (targetRotationY - sphere.rotation.y) * 0.05

      // Pulsing glow effect
      const time = Date.now() * 0.001
      material.emissiveIntensity = 0.4 + Math.sin(time * 2) * 0.2
      outerMaterial.opacity = 0.08 + Math.sin(time * 3) * 0.04

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      
      geometry.dispose()
      material.dispose()
      innerGeometry.dispose()
      innerMaterial.dispose()
      outerGeometry.dispose()
      outerMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div 
      ref={mountRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0f0f1a 100%)',
      }}
    />
  )
}

export default GlowingSphere
