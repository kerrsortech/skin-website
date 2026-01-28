import { Logo } from "@/components/ui/logo";

export function Footer() {
    return (
        <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Logo className="mb-4" />
                        <p className="text-slate-500 text-sm leading-relaxed">
                            AI-powered skincare personalization for modern beauty brands.
                            Science-backed recommendations for every skin type.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li><a href="#" className="hover:text-primary transition-colors">Skin Analysis</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Virtual Assistant</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Admin Dashboard</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Integration</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 text-sm">
                        © {new Date().getFullYear()} Claria. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {/* Social icons would go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
