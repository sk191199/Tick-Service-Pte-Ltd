import React from 'react';
import { Box, Typography, Paper, Avatar, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

const columns = [
	{
		title: 'To do',
		cards: [
			{
				tag: { label: 'DESIGN SYSTEM', color: '#4ade80' },
				title: 'Hero section',
				desc: 'Create a design system for a hero section in 2 different variants. Create a simple presentation with these components.',
				avatars: [
					{ label: 'VH', color: '#1976d2' },
					{ label: 'AG', color: '#fbbf24' },
				],
			},
			{
				tag: { label: 'TYPOGRAPHY', color: '#38bdf8' },
				title: 'Typography change',
				desc: 'Modify typography and styling of text placed on 6 screens of the website design. Prepare a documentation.',
				avatars: [
					{ label: 'ML', color: '#f43f5e' },
				],
			},
			{
				tag: { label: 'DESIGN SYSTEM', color: '#4ade80' },
				title: 'Hero section',
				desc: 'Create a design system for a hero section in 2 different variants. Create a simple presentation with these components.',
				avatars: [
					{ label: 'VH', color: '#1976d2' },
					{ label: 'AG', color: '#fbbf24' },
				],
			},
		],
	},
	{
		title: 'In progress',
		cards: [
			{
				tag: { label: 'DEVELOPMENT', color: '#f43f5e' },
				title: 'Implement design screens',
				desc: 'Our designers created 6 screens for a website that needs to be implemented by our dev team.',
				avatars: [
					{ label: 'VH', color: '#1976d2' },
					{ label: 'LK', color: '#22d3ee' },
				],
			},
			{
				tag: { label: 'DEVELOPMENT', color: '#f43f5e' },
				title: 'Implement design screens',
				desc: 'Our designers created 6 screens for a website that needs to be implemented by our dev team.',
				avatars: [
					{ label: 'VH', color: '#1976d2' },
					{ label: 'LK', color: '#22d3ee' },
				],
			},
		],
	},
	{
		title: 'Done',
		cards: [
			{
				tag: { label: 'DEVELOPMENT', color: '#f43f5e' },
				title: 'Fix bugs in the CSS code',
				desc: 'Fix small bugs that are essential to prepare for the next release that will happen this quarter.',
				avatars: [
					{ label: 'HU', color: '#f43f5e' },
					{ label: 'NL', color: '#fbbf24' },
				],
			},
			{
				tag: { label: 'TYPOGRAPHY', color: '#38bdf8' },
				title: 'Proofread final text',
				desc: 'The text provided by marketing department needs to be proofread so that we make sure that it fits into our design.',
				avatars: [
					{ label: 'AG', color: '#fbbf24' },
				],
			},
			{
				tag: { label: 'DESIGN SYSTEM', color: '#4ade80' },
				title: 'Responsive design',
				desc: 'All designs need to be responsive. The requirement is that it fits all web and mobile screens.',
				avatars: [
					{ label: 'VH', color: '#1976d2' },
					{ label: 'AG', color: '#fbbf24' },
				],
			},
		],
	},
];

const PreFabricationTracking = () => (
	<Box
		sx={{
			bgcolor: '#eaf2fb',
			minHeight: '100vh',
			fontFamily: 'Roboto, Arial, sans-serif',
			fontSize: 13, // smaller base font
		}}
	>
		<Navbar />
		<Sidebar />
		<Box sx={{ ml: '230px', pt: '80px', px: 2, pb: 4 }}>
			<Box
				sx={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					mb: 3,
				}}
			>
				<Typography variant="h5" sx={{ fontWeight: 700, fontSize: 20 }}>
					Pre-fabrication tracking
				</Typography>
				<Typography sx={{ color: '#888', fontWeight: 500, fontSize: 14 }}>
					This week{' '}
					<span style={{ fontSize: 16, verticalAlign: 'middle' }}>▼</span>
				</Typography>
			</Box>
			<Box
				sx={{
					display: 'flex',
					flexWrap: 'wrap',
					gap: 6,
					width: '100%',
					overflowX: 'auto',
					alignItems: 'stretch', // Ensures columns are same height
					'@media (max-width: 1200px)': {
						gap: 1,
					},
				}}
			>
				{columns.map((col) => (
					<Box
						key={col.title}
						sx={{
							width: 260,
							minWidth: 260,
							maxWidth: 260,
							display: 'flex',
							flexDirection: 'column',
							gap: 2,
							alignItems: 'stretch', // Ensures cards are same width
						}}
					>
						{/* Column header */}
						<Box
							sx={{
								display: 'flex',
								alignItems: 'center',
								mb: 1,
								gap: 1,
							}}
						>
							<Typography sx={{ fontWeight: 600, fontSize: 15, flex: 1 }}>
								{col.title}
							</Typography>
							<IconButton
								size="small"
								sx={{
									bgcolor: '#fff',
									border: '1px solid #e3e8f0',
									mr: 0.5,
								}}
							>
								<AddIcon fontSize="small" />
							</IconButton>
							<IconButton
								size="small"
								sx={{
									bgcolor: '#fff',
									border: '1px solid #e3e8f0',
								}}
							>
								<MoreHorizIcon fontSize="small" />
							</IconButton>
						</Box>
						{/* Cards */}
						<Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
							{col.cards.map((card, idx) => (
								<Paper
									key={idx}
									sx={{
										borderRadius: 2,
										p: 2,
										bgcolor: '#fff',
										boxShadow: '0 2px 8px 0 rgba(16,30,54,0.04)',
										display: 'flex',
										flexDirection: 'column',
										height: 140,
										width: '100%',
										fontSize: 13,
										justifyContent: 'space-between',
									}}
								>
									<Box
										sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}
									>
										<Box
											sx={{
												bgcolor: card.tag.color,
												color: '#fff',
												fontWeight: 700,
												fontSize: 11,
												px: 1,
												py: 0.2,
												borderRadius: 2,
												mr: 1,
												textTransform: 'uppercase',
												letterSpacing: 0.5,
												minWidth: 0,
												fontFamily: 'inherit',
											}}
										>
											{card.tag.label}
										</Box>
										<Box sx={{ flex: 1 }} />
										<IconButton size="small">
											<MoreHorizIcon
												sx={{ color: '#b0b0b0', fontSize: 16 }}
											/>
										</IconButton>
									</Box>
									<Typography
										sx={{
											fontWeight: 600,
											fontSize: 14,
											mb: 0.3,
											fontFamily: 'inherit',
										}}
									>
										{card.title}
									</Typography>
									<Typography
										sx={{
											color: '#444',
											fontSize: 12,
											mb: 1,
											fontFamily: 'inherit',
											flex: 1,
										}}
									>
										{card.desc}
									</Typography>
									<Box sx={{ display: 'flex', gap: 1 }}>
										{card.avatars.map((a, i) => (
											<Avatar
												key={i}
												sx={{
													width: 24,
													height: 24,
													fontSize: 12,
													fontWeight: 700,
													bgcolor: a.color,
													color: '#fff',
													border: '2px solid #fff',
													boxShadow: 1,
													fontFamily: 'inherit',
												}}
											>
												{a.label}
											</Avatar>
										))}
									</Box>
								</Paper>
							))}
						</Box>
					</Box>
				))}
			</Box>
		</Box>
	</Box>
);

export default PreFabricationTracking;