import type { FloorplanData, FloorAsset, AssetType, AssetBadge } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../command-types.js';
import { generateId } from '../../engine/graph.js';
import { detectZone } from '../../engine/zone-detector.js';

export function addAssetCmd(
  symbolId: string,
  x: number,
  y: number,
  width: number,
  height: number,
  assetType: AssetType = 'static',
): PlanMutation {
  return (plan) => {
    const id = generateId();
    const zoneId = detectZone(plan, { x, y }) ?? undefined;
    const asset: FloorAsset = {
      id, symbolId, x, y, width, height,
      rotation: 0, assetType, zoneId,
    };
    return { ...plan, assets: { ...plan.assets, [id]: asset } };
  };
}

export function deleteAssetCmd(assetId: string): PlanMutation {
  return (plan) => {
    const assets = { ...plan.assets };
    delete assets[assetId];
    return { ...plan, assets };
  };
}

export function moveAssetCmd(assetId: string, x: number, y: number): PlanMutation {
  return (plan) => {
    const asset = plan.assets[assetId];
    if (!asset) return plan;
    const zoneId = detectZone(plan, { x, y }) ?? undefined;
    return { ...plan, assets: { ...plan.assets, [assetId]: { ...asset, x, y, zoneId } } };
  };
}

export function resizeAssetCmd(assetId: string, width: number, height: number): PlanMutation {
  return (plan) => {
    const asset = plan.assets[assetId];
    if (!asset) return plan;
    return { ...plan, assets: { ...plan.assets, [assetId]: { ...asset, width, height } } };
  };
}

export function rotateAssetCmd(assetId: string, rotation: number): PlanMutation {
  return (plan) => {
    const asset = plan.assets[assetId];
    if (!asset) return plan;
    return { ...plan, assets: { ...plan.assets, [assetId]: { ...asset, rotation } } };
  };
}

export function bindEntityCmd(
  assetId: string,
  entityId: string | undefined,
  badge: Partial<AssetBadge>,
): PlanMutation {
  return (plan) => {
    const asset = plan.assets[assetId];
    if (!asset) return plan;
    const merged: FloorAsset = {
      ...asset,
      entityId,
      assetType: entityId ? 'dynamic' : 'static',
      badge: entityId ? {
        showStateDot: true,
        showValue:    false,
        showGlow:     true,
        ...badge,
      } : undefined,
    };
    return { ...plan, assets: { ...plan.assets, [assetId]: merged } };
  };
}

export function setAssetLabelCmd(assetId: string, label: string): PlanMutation {
  return (plan) => {
    const asset = plan.assets[assetId];
    if (!asset) return plan;
    return { ...plan, assets: { ...plan.assets, [assetId]: { ...asset, label } } };
  };
}
