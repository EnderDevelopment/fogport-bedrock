# FogPort Bedrock – Minecraft Bedrock Edition Horror Add-On

FogPort Bedrock is a Minecraft Bedrock Edition add-on that brings fog-horror stalking gameplay to Bedrock worlds through a custom watcher mob. It combines a behavior pack, which defines the `fromthefog:the_watcher` entity and drives it with a JavaScript spawn system written against the stable `@minecraft/server` Script API, with a resource pack that provides the entity's client-side visuals by reusing the vanilla zombie geometry, texture, animations and render controller, so no custom art files are required. The watcher silently appears in the distance, watches players, gives chase and attacks when it can see them, then vanishes with a teleport sound if approached, recreating the tense glimpsed-in-the-fog atmosphere of the original From the Fog concept as a standalone Bedrock implementation.

## Install

1. Obtain the two pack folders: `FromTheFog_BP` (behavior pack) and `FromTheFog_RP` (resource pack).
2. Replace every `uuid-placeholder` in `FromTheFog_BP/manifest.json` and `FromTheFog_RP/manifest.json` with your own unique UUIDs. Five are needed: behavior pack header, behavior pack data module, behavior pack script module, resource pack header, and resource pack module.
3. Build the distributable: place both folders into a single zip archive and rename it to `FromTheFog.mcaddon`, or copy the folders directly into the `behavior_packs` and `resource_packs` folders inside your device's `com.mojang` directory.
4. Open the `.mcaddon` file with Minecraft Bedrock Edition 1.26.40 or newer to import both packs.
5. In the world settings, activate `From the Fog Bedrock` under Behavior Packs and `From the Fog Bedrock Resources` under Resource Packs, then start the world.
6. No experimental toggles are required: the scripts use the stable `@minecraft/server` module, version 2.9.0.

## Use

1. Play normally once both packs are active. The scripted spawn system runs every 20 ticks (once per second); on each check, every online player has a 0.4% chance to trigger an appearance, so encounters happen every few minutes on average.
2. When a watcher appears, it is spawned 18–32 blocks away at the player's height plus one block, and a quiet enderman stare sound plays as a cue that something is out there. The watcher then wanders the area and watches you, looking at players from up to 32 blocks away.
3. If the watcher can see a player within 24 blocks, it targets that player and hunts: it moves faster than its wander speed and lands melee attacks dealing 6 damage (3 hearts). The entity has 40 HP (20 hearts), takes no fall damage, cannot open doors, and steers around damaging blocks.
4. Get close and it disappears: whenever a player comes within 5 blocks of a watcher, the script removes the entity and plays an enderman teleport sound, ending the encounter instantly.
5. For testing or staged scenes, summon the mob manually with `/summon fromthefog:the_watcher`. A creative-mode spawn egg is also available because the entity is marked spawnable.
6. Tune the experience by editing the constants at the top of `FromTheFog_BP/scripts/main.js`: `CHECK_INTERVAL` (ticks between spawn checks), `APPEARANCE_CHANCE`, `MIN_DISTANCE`, `MAX_DISTANCE` and `VANISH_DISTANCE`.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/47662625-9d22-4ffe-b093-e167fb31685a?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=47662625-9d22-4ffe-b093-e167fb31685a
