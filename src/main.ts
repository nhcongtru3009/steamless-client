// Module chính cho game loop của Screeps
// Đây là entry point mà server Screeps sẽ gọi mỗi tick

import config from './config';

// Khai báo interface cho CreepMemory để TypeScript biết về property 'role'
interface CreepMemory {
  role?: string;
}

// Hàm loop chính - được gọi mỗi tick (khoảng 100ms)
export function loop(): void {
  // Lấy tất cả creeps của người chơi
  const creeps = Game.creeps;
  
  // Lấy tất cả spawns của người chơi
  const spawns = Game.spawns;
  
  // Xử lý từng creep
  for (const name in creeps) {
    const creep = creeps[name];
    
    // Nếu creep đang mang năng lượng
    if (creep.store.getUsedCapacity(RESOURCE_ENERGY) > 0) {
      // Tìm structure cần nạp năng lượng
      const targets = creep.room.find(FIND_STRUCTURES, {
        filter: (structure) => {
          return (
            (structure.structureType === STRUCTURE_EXTENSION ||
             structure.structureType === STRUCTURE_SPAWN ||
             structure.structureType === STRUCTURE_TOWER) &&
            structure.store.getFreeCapacity(RESOURCE_ENERGY) > 0
          );
        }
      });
      
      if (targets.length > 0) {
        // Di chuyển đến và nạp năng lượng
        if (creep.transfer(targets[0], RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
          creep.moveTo(targets[0], { visualizePathStyle: { stroke: '#ffffff' } });
        }
      } else {
        // Không có gì để nạp, đi lấy năng lượng
        harvestEnergy(creep);
      }
    } else {
      // Creep không có năng lượng, đi lấy năng lượng
      harvestEnergy(creep);
    }
  }
  
  // Xử lý spawns - tạo creeps mới nếu cần
  for (const name in spawns) {
    const spawn = spawns[name];
    
    // Đếm số lượng harvester hiện tại
    const harvesters = Object.values(Game.creeps).filter(
      creep => (creep.memory as CreepMemory).role === 'harvester'
    ).length;
    
    // Tạo harvester mới nếu có ít hơn 2 con
    if (harvesters < 2 && spawn.canCreateCreep([WORK, CARRY, MOVE]) === OK) {
      spawn.createCreep([WORK, CARRY, MOVE], undefined, { role: 'harvester' });
    }
  }
}

// Hàm helper để harvest năng lượng
function harvestEnergy(creep: Creep): void {
  // Tìm source gần nhất
  const sources = creep.room.find(FIND_SOURCES);
  
  if (sources.length > 0) {
    const source = sources[0];
    
    if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
      creep.moveTo(source, { visualizePathStyle: { stroke: '#ffaa00' } });
    }
  }
}

// Export config để sử dụng trong các module khác
export { config };
