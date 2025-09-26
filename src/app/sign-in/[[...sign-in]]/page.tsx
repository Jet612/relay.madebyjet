"use client";

import * as Clerk from "@clerk/elements/common";
import * as SignUp from "@clerk/elements/sign-up";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import Link from "next/link";

export default function SignUpPage() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
			{/* Floating Orbs */}
			<div className="absolute top-20 left-20 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl"></div>
			<div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl"></div>
			<div className="absolute top-1/2 left-10 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl"></div>

			<div className="relative z-10 w-full max-w-md">
				{/* Main Card */}
				<div className="bg-neutral-900/40 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
					{/* Logo/Brand Section */}
					<div className="text-center mb-8">
						<h1 className="text-4xl font-bold text-indigo-500 mb-3">Relay</h1>
						<p className="text-slate-300 text-lg">Sign in to get chatting</p>
					</div>

					{/* Sign Up Form */}
					<SignUp.Root>
						<SignUp.Step name="start">
							<SignUp.Captcha />
							<div className="space-y-4">
								<Clerk.Connection name="google" asChild>
									<Button
										variant="outline"
										size="lg"
										className="w-full bg-white/10 hover:bg-white/20 border-white/30 text-white backdrop-blur-sm transition-all duration-300 hover:scale-101 hover:shadow-lg"
									>
										<FcGoogle className="mr-3 text-xl" />
										Continue with Google
									</Button>
								</Clerk.Connection>

								<Clerk.Connection name="apple" asChild>
									<Button
										variant="outline"
										size="lg"
										className="w-full bg-white/10 hover:bg-white/20 border-white/30 text-white backdrop-blur-sm transition-all duration-300 hover:scale-101 hover:shadow-lg"
									>
										<FaApple className="mr-3 text-xl" />
										Continue with Apple
									</Button>
								</Clerk.Connection>
							</div>
						</SignUp.Step>

						<SignUp.Step name="continue">
							<div className="space-y-4">
								<Clerk.Field name="username">
									<Clerk.Label className="text-slate-300 text-sm font-medium">
										Username
									</Clerk.Label>
									<Clerk.Input className="w-full bg-white/10 border-white/30 text-white rounded-lg px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
									<Clerk.FieldError className="text-red-400 text-sm" />
								</Clerk.Field>
								<SignUp.Action submit asChild>
									<Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
										Continue
									</Button>
								</SignUp.Action>
							</div>
						</SignUp.Step>
					</SignUp.Root>
				</div>

				{/* Additional Info */}
				<div className="text-center mt-6">
					<p className="text-slate-500 text-sm flex justify-center gap-4">
						<Link href="/terms" className="hover:text-indigo-400">
							Terms of Service
						</Link>
						<Link href="/privacy" className="hover:text-indigo-400">
							Privacy Policy
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}
