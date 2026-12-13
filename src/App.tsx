import { useState, type SubmitEvent, type ChangeEvent } from "react";

// *** Types - Data ***
type AppData = {
	logo: {
		src: string;
		alt: string;
	};
	hero: {
		mobile: {
			src: string;
			alt: string;
		};
		desktop: {
			src: string;
			alt: string;
		};
	};
	content: {
		heading: {
			secondary: string;
			primary: string;
		};
		description: string;
	};
	form: {
		placeholder: string;
		label: string;
		errorMessage: string;
		successMessage: (email: string) => string;
	};
};

type FormState = {
	email: string;
	isError: boolean;
};
// *** End of Types - Data ***

// *** Data ***
const data: AppData = {
	logo: {
		src: "./images/logo.svg",
		alt: "Base Apparel Logo",
	},

	hero: {
		mobile: {
			src: "./images/hero-mobile.jpg",
			alt: "Beautiful Woman",
		},
		desktop: {
			src: "./images/hero-desktop.jpg",
			alt: "Beautiful Woman",
		},
	},

	content: {
		heading: {
			secondary: "We're",
			primary: "coming soon",
		},
		description:
			"Hello fellow shoppers! We're currently building our new fashion store. Add your email below to stay up-to-date with announcements and our launch deals.",
	},

	form: {
		label: "Email Address",
		placeholder: "Email Address",
		errorMessage: "Please provide a valid email",
		successMessage: (email) =>
			`Thank you! We have received your email: ${email}. We'll keep you updated! 😊`,
	},
};
// *** End of Data ***

const App = () => {
	// *** Email Regex,  useState ( form - email | error message ), destructuring object ( data ) ***
	// *** Small Regex for Frontend Mentor Challenge ****
	const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

	const [form, setForm] = useState<FormState>({
		email: "",
		isError: false,
	});

	const { logo, hero, content, form: formData } = data;
	// *** End of Email Regex,  useState ( form - email | error message ), destructuring object ( data ) ***

	// *** Handle Submit ***
	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		const normalizedEmail = form.email.trim().toLowerCase();

		if (!emailRegex.test(normalizedEmail)) {
			setForm({
				email: normalizedEmail,
				isError: true,
			});
			return;
		}

		setForm({
			email: normalizedEmail,
			isError: false,
		});

		const delayMessage = 250;

		window.setTimeout(() => {
			alert(formData.successMessage(normalizedEmail));
		}, delayMessage);
	};
	// *** End of Handle Submit ***

	// *** Handle Change ***
	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setForm({
			email: e.target.value,
			isError: false,
		});
	};
	// *** End of Handle Change ***

	return (
		<main className="flex min-h-screen items-center justify-center bg-white p-0 sm:p-6">
			<section className="grid min-h-screen w-full max-w-360 grid-cols-1 overflow-hidden bg-[linear-gradient(135deg,#fff4f4,#fff)] shadow-[0_4px_20px_rgba(0,0,0,0.08)] lg:min-h-200 lg:grid-cols-[1.36fr_1fr] lg:bg-[url('/images/bg-pattern-desktop.svg'),linear-gradient(to_right,#fff4f4_0%,#fff_100%)] lg:bg-cover lg:bg-center sm:min-h-0">
				{/* Main Content */}
				<div className="flex flex-col lg:justify-center lg:px-[clamp(48px,10vw,154px)]">
					{/* Logo*/}
					<div className="px-8 py-8 sm:px-10 lg:px-0 lg:py-0 lg:mb-[clamp(64px,9vw,136px)]">
						<img
							src={logo.src}
							alt={logo.alt}
							className="w-25 sm:w-30 lg:w-39.5"
						/>
					</div>
					{/* End of Logo*/}

					{/* Mobile Image - Responsive Design */}
					<div className="block lg:hidden">
						<img
							src={hero.mobile.src}
							alt={hero.mobile.alt}
							className="block aspect-375/250 w-full object-cover"
						/>
					</div>
					{/* End of Mobile Image - Responsive Design */}

					{/* Content - Heading, Description and Form */}
					<div className="mx-auto w-full max-w-125 px-8 py-16 text-center sm:px-12 lg:mx-0 lg:max-w-none lg:px-0 lg:py-0 lg:text-left">
						{/* Heading */}
						<h1 className="mb-6 text-[clamp(40px,5vw,64px)] leading-[1.08] font-semibold tracking-[0.27em] text-tertiary uppercase">
							<span className="block font-light text-primary">
								{content.heading.secondary}
							</span>
							{content.heading.primary}
						</h1>
						{/* End of Heading */}

						{/* Description */}
						<p className=" mb-8 text-sm leading-[1.8] text-primary sm:text-base lg:max-w-111">
							{content.description}
						</p>
						{/* End of Description */}

						{/* Form - Label, Input Email, Button, Error Message */}
						<form
							onSubmit={handleSubmit}
							noValidate
							className="relative mx-auto w-full max-w-111.25 lg:mx-0"
						>
							<label htmlFor="email" className="sr-only">
								{formData.label}
							</label>

							<input
								id="email"
								type="email"
								name="email"
								autoComplete="email"
								value={form.email}
								onChange={handleChange}
								placeholder={formData.placeholder}
								aria-invalid={form.isError}
								aria-describedby={
									form.isError ? "email-error" : undefined
								}
								className={`h-14 w-full rounded-full border bg-transparent pl-6 pr-32 text-sm text-tertiary outline-none transition-colors placeholder:text-primary sm:text-base ${form.isError ? "border-2 border-secondary" : "border-primary/50"}`}
							/>

							<button
								type="submit"
								aria-label="Submit email"
								className=" absolute top-0 right-0 flex h-14 w-20 cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,hsl(0,80%,86%),hsl(0,74%,74%))] shadow-md transition-all duration-300 hover:opacity-80 hover:shadow-lg sm:w-25"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="12"
									height="20"
									viewBox="0 0 12 20"
									fill="none"
									aria-hidden="true"
								>
									<path
										d="M1 1l8.836 8.836L1 18.671"
										stroke="white"
										strokeWidth="2"
									/>
								</svg>
							</button>

							{form.isError && (
								<div className="absolute top-[30%] right-23 -translate-y-[30%] sm:right-28">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<circle
											cx="12"
											cy="12"
											r="12"
											fill="#F96464"
										/>
										<path
											fill="#fff"
											d="M13.256 6v9.056h-2V6h2zm-.944 12.464c-.384 0-.699-.104-.944-.312a1.027 1.027 0 0 1-.368-.824c0-.33.125-.608.376-.832.25-.224.563-.336.936-.336.373 0 .68.112.92.336.24.224.36.501.36.832 0 .341-.117.616-.352.824-.235.208-.544.312-.928.312z"
										/>
									</svg>
								</div>
							)}

							<p
								id="email-error"
								role="alert"
								className={`px-6 pt-2 text-left text-[13px] text-secondary ${form.isError ? "block" : "hidden"}`}
							>
								{formData.errorMessage}
							</p>
						</form>
						{/* End of Form - Label, Input Email, Button, Error Message */}
					</div>
					{/* End of Content - Heading, Description and Form */}
				</div>
				{/* End of Main Content */}

				{/* Desktop Image - Responsive Design */}
				<div className="hidden min-h-full lg:block">
					<img
						src={hero.desktop.src}
						alt={hero.desktop.alt}
						className="h-full min-h-200 w-full object-cover"
					/>
				</div>
				{/* End of Desktop Image - Responsive Design */}
			</section>
		</main>
	);
};

export default App;
