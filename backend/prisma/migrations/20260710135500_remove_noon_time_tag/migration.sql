-- Remove now-unused TIME/NOON preset tag image (no image was prepared for it)
DELETE FROM `TagImage` WHERE `category` = 'TIME' AND `value` = 'NOON';

-- Any Event still tagged NOON would violate the narrowed enum below; clear it first
UPDATE `Event` SET `timeTag` = NULL WHERE `timeTag` = 'NOON';

-- AlterTable
ALTER TABLE `Event` MODIFY `timeTag` ENUM('MORNING', 'NIGHT') NULL;
