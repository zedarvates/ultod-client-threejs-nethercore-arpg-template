// SPDX-License-Identifier: MIT
// ARPG Controls: Continuous Click-to-Move, Cursor Aiming, and Ability Triggering.
// Note: Client-side actions are presentation intents subject to server authority.

import * as THREE from "three";

export interface SkillTrigger {
  slot: number;
  key: string;
  name: string;
  cooldownSeconds: number;
  rangeMeters: number;
}

export class ARPGControls {
  private raycaster = new THREE.Raycaster();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  public isHoldingMove = false;
  public targetDestination: THREE.Vector3 | null = null;
  public cursorGroundPoint: THREE.Vector3 = new THREE.Vector3();
  public maxRunSpeed = 6.0; // meters/sec

  public skills: SkillTrigger[] = [
    { slot: 1, key: "KeyQ", name: "Cleave", cooldownSeconds: 1.5, rangeMeters: 2.5 },
    { slot: 2, key: "KeyW", name: "Dash", cooldownSeconds: 4.0, rangeMeters: 8.0 },
    { slot: 3, key: "KeyE", name: "Slam", cooldownSeconds: 5.0, rangeMeters: 4.0 },
    { slot: 4, key: "KeyR", name: "Rift", cooldownSeconds: 12.0, rangeMeters: 10.0 }
  ];

  public updateCursorRay(clientX: number, clientY: number, camera: THREE.Camera, canvas: HTMLCanvasElement): THREE.Vector3 | null {
    const rect = canvas.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(mouse, camera);
    const hit = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.groundPlane, hit)) {
      this.cursorGroundPoint.copy(hit);
      return hit;
    }
    return null;
  }

  public computeLocomotion(currentPos: THREE.Vector3, targetPos: THREE.Vector3 | null, delta: number): { nextPos: THREE.Vector3; yaw: number } {
    if (!targetPos) return { nextPos: currentPos, yaw: 0 };
    const diff = new THREE.Vector3().subVectors(targetPos, currentPos);
    diff.y = 0;
    const dist = diff.length();
    if (dist < 0.1) {
      this.targetDestination = null;
      return { nextPos: currentPos, yaw: Math.atan2(diff.x, diff.z) };
    }
    const yaw = Math.atan2(diff.x, diff.z);
    const stepDist = Math.min(dist, this.maxRunSpeed * delta);
    diff.normalize().multiplyScalar(stepDist);
    return { nextPos: currentPos.clone().add(diff), yaw };
  }
}
