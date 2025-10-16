-- Migration: add columna 'categoria' a la tabla productos
-- Ejecutar en MySQL (por ejemplo desde mysql CLI o Workbench)

-- Comprobar si la columna ya existe y añadirla si no
SELECT DATABASE() INTO @db;
SELECT COUNT(*) INTO @col_exists
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = @db
	AND TABLE_NAME = 'productos'
	AND COLUMN_NAME = 'categoria';

SET @sql := IF(@col_exists = 0,
	'ALTER TABLE productos ADD COLUMN categoria VARCHAR(100) DEFAULT NULL',
	'SELECT "columna ya existe"');

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Verificar
SELECT id, nombre, precio, stock, categoria FROM productos LIMIT 10;