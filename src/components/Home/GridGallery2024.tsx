"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const gallery2024Items = [
	{
		id: 1,
		title: "Opening Ceremony",
		src: "/placeholder.png",
		description: "Kickoff event with inspiring talks"
	},
	{
		id: 2,
		title: "Team Formation",
		src: "/placeholder.png", 
		description: "Brilliant minds coming together"
	},
	{
		id: 3,
		title: "Coding Marathon",
		src: "/placeholder.png",
		description: "36 hours of intense coding"
	},
	{
		id: 4,
		title: "Mentorship Sessions",
		src: "/placeholder.png",
		description: "Guidance from industry experts"
	},
	{
		id: 5,
		title: "Innovation Showcase",
		src: "/placeholder.png",
		description: "Presenting groundbreaking solutions"
	},
	{
		id: 6,
		title: "Award Ceremony",
		src: "/placeholder.png",
		description: "Celebrating the winners"
	},
];

export default function GridGallery2024(): React.JSX.Element {
	return (
		<section id="gallery-2024" className="py-16 md:py-24 relative overflow-hidden">
			{/* Background gradient */}
			<div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5"></div>
			
			<div className="container mx-auto px-4 relative z-10">
				{/* Section Header */}
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
				>
					<div className="relative inline-block">
						<motion.h2
							className="text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--foreground))] mb-4"
							style={{ fontFamily: "var(--font-playfair-display)" }}
							initial={{ opacity: 0, scale: 0.9 }}
							whileInView={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.8, delay: 0.2 }}
							viewport={{ once: true }}
						>
							M# 2024 Highlights
						</motion.h2>

						{/* Black underline - full width */}
						<motion.div
							className="absolute -bottom-3 left-0 h-1 bg-[hsl(var(--foreground))] rounded-full"
							initial={{ width: 0 }}
							whileInView={{ width: "100%" }}
							transition={{ duration: 0.8, delay: 0.5 }}
							viewport={{ once: true }}
						/>
					</div>

					<motion.p
						className="text-lg md:text-xl text-[hsl(var(--foreground))]/70 max-w-3xl mx-auto mt-6"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.4 }}
						viewport={{ once: true }}
					>
						Relive the amazing moments from M# 2024, where innovation met creativity and brilliant minds came together to shape the future.
					</motion.p>
				</motion.div>

				{/* Logo Section */}
				<motion.div
					className="flex justify-center mb-12"
					initial={{ opacity: 0, scale: 0.8 }}
					whileInView={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, delay: 0.3 }}
					viewport={{ once: true }}
				>
					<div className="relative">
						<div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-2xl blur-sm"></div>
						<Image
							src="/M-Hash-Logo2.png"
							alt="M-Hash 2024 Logo"
							width={200}
							height={200}
							className="relative z-10 drop-shadow-lg transition-transform duration-300 hover:scale-105"
						/>
					</div>
				</motion.div>

				{/* Grid Gallery */}
				<motion.div
					className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.4 }}
					viewport={{ once: true }}
				>
					{gallery2024Items.map((item, index) => (
						<motion.div
							key={item.id}
							className="group relative backdrop-blur-xl bg-gradient-to-br from-white/20 via-white/10 to-white/5 dark:from-white/10 dark:via-white/5 dark:to-white/2 border border-white/30 dark:border-white/20 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.1 * index }}
							viewport={{ once: true }}
							style={{
								boxShadow: `
									0 20px 40px -12px rgba(0, 0, 0, 0.25),
									0 0 0 1px rgba(255, 255, 255, 0.2),
									inset 0 1px 0 rgba(255, 255, 255, 0.3)
								`,
							}}
						>
							{/* Image Container */}
							<div className="relative aspect-[4/3] overflow-hidden">
								<Image
									src={item.src}
									alt={item.title}
									fill
									className="object-cover transition-transform duration-500 group-hover:scale-110"
								/>
								{/* Gradient overlay */}
								<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
							</div>

							{/* Content */}
							<div className="p-6">
								<h3 className="text-xl font-bold text-[hsl(var(--foreground))] mb-2 group-hover:text-purple-600 transition-colors duration-300">
									{item.title}
								</h3>
								<p className="text-[hsl(var(--foreground))]/70 text-sm leading-relaxed">
									{item.description}
								</p>
							</div>

							{/* Hover effect border */}
							<div className="absolute inset-0 rounded-2xl border-2 border-purple-500/0 group-hover:border-purple-500/30 transition-all duration-300"></div>
						</motion.div>
					))}
				</motion.div>

				{/* Bottom description */}
				<motion.div
					className="text-center mt-12"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.6 }}
					viewport={{ once: true }}
				>
					<p className="text-[hsl(var(--foreground))]/60 max-w-2xl mx-auto">
						From intense coding sessions to breakthrough innovations, M# 2024 was a celebration of technology, creativity, and collaboration. Get ready for an even more spectacular M# 2025!
					</p>
				</motion.div>
			</div>
		</section>
	);
}
