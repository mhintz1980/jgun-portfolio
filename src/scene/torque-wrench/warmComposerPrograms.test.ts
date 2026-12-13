import { expect, it, vi } from 'vitest'
import { Group, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, WebGLRenderTarget, type WebGLRenderer } from 'three'
import { warmComposerPrograms } from './warmComposerPrograms'

it('restores the render destination, lights and shared materials if the last shader pass fails', () => {
  const prior = new WebGLRenderTarget()
  const portal = new Group()
  const ring = new Mesh(undefined, new MeshBasicMaterial())
  const wrench = new Mesh(undefined, new MeshBasicMaterial())
  portal.visible = ring.visible = false
  ring.material.transparent = true
  const setRenderTarget = vi.fn()
  const compile = vi.fn((subject) => {
    if (subject === wrench) return
    expect(ring.visible).toBe(true)
    expect(wrench.material.transparent).toBe(true)
    if (!portal.visible) throw new Error('link failed')
  })
  const renderer = {
    getRenderTarget: () => prior,
    getActiveCubeFace: () => 3,
    getActiveMipmapLevel: () => 1,
    setRenderTarget,
    compile,
  } as unknown as WebGLRenderer
  expect(() =>
    warmComposerPrograms(renderer, new Scene(), new PerspectiveCamera(), { ring, wrench, portal, sourceRing: wrench }),
  ).toThrow('link failed')
  expect(compile).toHaveBeenCalledTimes(4)
  expect(setRenderTarget).toHaveBeenLastCalledWith(prior, 3, 1)
  expect(portal.visible).toBe(false)
  expect(ring.visible).toBe(false)
  expect(ring.material.transparent).toBe(true)
  expect(wrench.material.transparent).toBe(false)
})
