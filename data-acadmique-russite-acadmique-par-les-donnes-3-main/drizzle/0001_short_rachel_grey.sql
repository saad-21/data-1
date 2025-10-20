CREATE TABLE `testimonials` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`title` text NOT NULL,
	`institution` text NOT NULL,
	`content` text NOT NULL,
	`rating` integer NOT NULL,
	`published` integer DEFAULT true,
	`created_at` text NOT NULL
);
