import {
  BoxGeometry,
  DataTexture,
  Group,
  InstancedMesh,
  LinearFilter,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  SRGBColorSpace,
} from 'three'

type Block = [x: number, y: number, z: number, width: number, height: number, depth: number]

function makePanelTexture() {
  const side = 64
  const pixels = new Uint8Array(side * side * 4)
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const index = (y * side + x) * 4
      const grain = Math.imul((x + 1) * 157 + (y + 1) * 4787, 2654435761) >>> 26
      const shade = 173 + grain + (y % 4 === 0 ? 0 : 17)
      pixels.set([shade, shade, shade, 255], index)
    }
  }
  const texture = new DataTexture(pixels, side, side)
  texture.magFilter = LinearFilter
  texture.minFilter = LinearFilter
  texture.colorSpace = SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

export function createServerModel() {
  const texture = makePanelTexture()
  const materials = {
    frame: new MeshStandardMaterial({ color: 0x32211c, roughness: 0.72, metalness: 0.24 }),
    board: new MeshStandardMaterial({ color: 0x493027, roughness: 0.83, metalness: 0.12 }),
    panel: new MeshStandardMaterial({ color: 0x9c7663, map: texture, roughness: 0.68, metalness: 0.22 }),
    vent: new MeshBasicMaterial({ color: 0x311e18 }),
    copper: new MeshStandardMaterial({ color: 0xb05e3c, roughness: 0.52, metalness: 0.36 }),
    trace: new MeshBasicMaterial({ color: 0x995b49 }),
    signal: new MeshBasicMaterial({ color: 0xffa461 }),
  }
  type Finish = keyof typeof materials
  const batches = new Map<Finish, Block[]>()
  const box = (finish: Finish, ...dimensions: Block) => {
    const batch = batches.get(finish)
    if (batch) batch.push(dimensions)
    else batches.set(finish, [dimensions])
  }

  // The copper band sits between two graphite layers of the mounting board.
  box('frame', 0, -0.31, 0, 5.45, 0.19, 4.15)
  box('copper', 0, -0.195, 0, 5.65, 0.045, 4.35)
  box('board', 0, -0.075, 0, 5.6, 0.19, 4.3)
  box('signal', 0, -0.202, 2.184, 2.62, 0.018, 0.022)
  for (const x of [-2.53, 2.53]) {
    for (const z of [-1.94, 1.94]) {
      box('copper', x, 0.028, z, 0.16, 0.034, 0.16)
      box('vent', x, 0.051, z, 0.065, 0.018, 0.065)
    }
  }

  for (const [x, z, floors] of [[-1.65, -0.76, 5], [-0.14, 0.28, 8], [1.38, -0.16, 6]]) {
    const width = 1.24
    const depth = 1.22
    const height = floors * 0.305 + 0.34
    const front = z + depth / 2

    box('frame', x, height / 2, z, width, height, depth)
    box('board', x, height, z, width + 0.04, 0.092, depth + 0.03)
    box('copper', x, height + 0.055, front - 0.095, width - 0.33, 0.029, 0.065)
    for (const side of [-1, 1]) {
      box('copper', x + side * (width / 2 - 0.04), height / 2, front + 0.032, 0.06, height - 0.09, 0.075)
      box('board', x + side * (width / 2 + 0.009), height / 2, z, 0.037, height - 0.25, depth - 0.23)
    }
    for (let slot = 0; slot < floors; slot++) {
      const y = 0.24 + slot * 0.305
      box('panel', x, y, front + 0.03, width - 0.18, 0.263, 0.072)
      for (let vent = 0; vent < 4; vent++) {
        box('vent', x - 0.32 + vent * 0.139, y - 0.02, front + 0.073, 0.087, 0.102, 0.014)
      }
      box(slot % 3 === 1 ? 'copper' : 'signal', x + 0.35, y + 0.008, front + 0.077, 0.07, 0.04, 0.021)
      box('vent', x + 0.35, y - 0.055, front + 0.076, 0.07, 0.02, 0.021)
    }
    for (let slot = 0; slot < 6; slot++) {
      box('vent', x - 0.4 + slot * 0.16, height + 0.051, z - 0.13, 0.07, 0.02, 0.52)
    }
  }

  const trace = (points: [number, number][]) => {
    for (let index = 1; index < points.length; index++) {
      const [x, z] = points[index - 1]
      const [nextX, nextZ] = points[index]
      box('trace', (x + nextX) / 2, 0.024, (z + nextZ) / 2, Math.abs(x - nextX) + 0.028, 0.017, Math.abs(z - nextZ) + 0.028)
    }
    const [x, z] = points[points.length - 1]
    box('signal', x, 0.035, z, 0.09, 0.021, 0.09)
  }
  trace([[-1.62, -0.12], [-1.62, 1.55], [-2.22, 1.55], [-2.22, 0.76]])
  trace([[-0.48, 0.91], [-0.48, 1.78], [0.91, 1.78], [0.91, 1.41]])
  trace([[0.17, 0.92], [0.17, 1.16], [1.52, 1.16], [1.52, 1.72], [2.04, 1.72]])
  trace([[1.66, 0.47], [1.66, 0.91], [2.26, 0.91], [2.26, -0.82]])
  trace([[-0.13, -0.33], [-0.13, -1.7], [1.38, -1.7], [1.38, -1.12]])
  for (const [x, z] of [[-2.18, 1.12], [-0.94, 1.5], [1.14, 1.49], [2.13, -0.45]]) {
    box('frame', x, 0.08, z, 0.31, 0.12, 0.29)
    box('copper', x, 0.15, z, 0.18, 0.027, 0.16)
  }

  const group = new Group()
  const geometry = new BoxGeometry()
  const transform = new Object3D()
  for (const [finish, blocks] of batches) {
    const mesh = new InstancedMesh(geometry, materials[finish], blocks.length)
    blocks.forEach(([x, y, z, width, height, depth], index) => {
      transform.position.set(x, y, z)
      transform.scale.set(width, height, depth)
      transform.updateMatrix()
      mesh.setMatrixAt(index, transform.matrix)
    })
    group.add(mesh)
  }

  return {
    group,
    dispose() {
      for (const mesh of group.children as InstancedMesh[]) mesh.dispose()
      geometry.dispose()
      texture.dispose()
      for (const material of Object.values(materials)) material.dispose()
    },
  }
}
