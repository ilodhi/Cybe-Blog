import { Component, type ErrorInfo, type ReactNode } from "react";
import { makePage } from "@keystatic/astro/ui";
import config from "../../keystatic.config";

const KeystaticPage = makePage(config);

class KeystaticErrorBoundary extends Component<
	{ children: ReactNode },
	{ error: Error | null }
> {
	state = { error: null as Error | null };

	static getDerivedStateFromError(error: Error) {
		return { error };
	}

	componentDidCatch(error: Error, info: ErrorInfo) {
		console.error("[Keystatic] render failed", error, info.componentStack);
	}

	render() {
		if (this.state.error) {
			return (
				<pre
					style={{
						margin: 0,
						padding: 24,
						fontFamily: "ui-monospace, monospace",
						fontSize: 13,
						color: "#b91c1c",
						whiteSpace: "pre-wrap",
						background: "#fff",
					}}
				>
					Keystatic failed to render:

					{this.state.error.stack || String(this.state.error)}
				</pre>
			);
		}
		return this.props.children;
	}
}

export function KeystaticApp() {
	return (
		<KeystaticErrorBoundary>
			<KeystaticPage />
		</KeystaticErrorBoundary>
	);
}
