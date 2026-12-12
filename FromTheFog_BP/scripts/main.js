import { system, world } from "@minecraft/server";

const WATCHER_ID = "fromthefog:the_watcher";
const CHECK_INTERVAL = 20;
const APPEARANCE_CHANCE = 0.004;
const MIN_DISTANCE = 18;
const MAX_DISTANCE = 32;
const VANISH_DISTANCE = 5;

function distanceSquared(first, second) {
  const x = first.x - second.x;
  const y = first.y - second.y;
  const z = first.z - second.z;
  return x * x + y * y + z * z;
}

function randomOffset(distance) {
  const angle = Math.random() * Math.PI * 2;
  const radius = MIN_DISTANCE + Math.random() * (MAX_DISTANCE - MIN_DISTANCE);
  return {
    x: Math.floor(Math.cos(angle) * radius),
    z: Math.floor(Math.sin(angle) * radius),
    distance
  };
}

function trySpawnWatcher(player) {
  if (Math.random() > APPEARANCE_CHANCE) {
    return;
  }

  const offset = randomOffset(MAX_DISTANCE);
  const location = {
    x: Math.floor(player.location.x + offset.x) + 0.5,
    y: Math.floor(player.location.y) + 1,
    z: Math.floor(player.location.z + offset.z) + 0.5
  };

  try {
    const watcher = player.dimension.spawnEntity(WATCHER_ID, location);
    watcher.addTag("fromthefog_temporary");
    player.playSound("mob.enderman.stare", { volume: 0.35, pitch: 0.7 });
  } catch (error) {
    return;
  }
}

function removeNearbyWatchers(player) {
  const nearby = player.dimension.getEntities({
    type: WATCHER_ID,
    location: player.location,
    maxDistance: VANISH_DISTANCE
  });

  for (const watcher of nearby) {
    try {
      watcher.remove();
      player.playSound("mob.enderman.teleport", { volume: 0.3, pitch: 1.2 });
    } catch (error) {
      continue;
    }
  }
}

system.runInterval(() => {
  for (const player of world.getPlayers()) {
    removeNearbyWatchers(player);
    trySpawnWatcher(player);
  }
}, CHECK_INTERVAL);

world.afterEvents.entitySpawn.subscribe((event) => {
  if (event.entity.typeId !== WATCHER_ID) {
    return;
  }

  system.runTimeout(() => {
    try {
      event.entity.playAnimation("animation.humanoid.move");
    } catch (error) {
      return;
    }
  }, 1);
});