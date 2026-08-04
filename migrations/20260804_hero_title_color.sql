-- Hero slide title color (CSS hex), editable in Admin → Hero.
-- Default: brand accent gold so titles are not plain white on the overlay.

ALTER TABLE hero_slides
  ADD COLUMN IF NOT EXISTS title_color TEXT DEFAULT '#c4a35a';

UPDATE hero_slides
SET title_color = '#c4a35a'
WHERE title_color IS NULL OR trim(title_color) = '';

COMMENT ON COLUMN hero_slides.title_color IS 'CSS color for the hero headline (e.g. #c4a35a)';
