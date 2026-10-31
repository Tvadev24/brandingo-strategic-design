import { Button } from '@/components/ui/Button';
import { Seo } from '@/components/ui/Seo';
import { VortexRing } from '@/components/ui/VortexRing';

export default function NotFound({ title = 'Page not found' }: { title?: string }) {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-surface pt-24">
      <Seo title="Page not found" description="The page you are looking for does not exist." noindex />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-electric">Error 404</p>
          <h1 className="display-2 mt-4">{title}</h1>
          <p className="lead mt-5 max-w-lg">The link may be broken or the page may have moved. Let’s get you back on track.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/">Back to home</Button>
            <Button to="/contact" variant="secondary" icon={false}>
              Contact us
            </Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <VortexRing className="w-full" />
          <span className="absolute inset-0 flex items-center justify-center font-display text-6xl font-extrabold tracking-tighter text-primary">404</span>
        </div>
      </div>
    </section>
  );
}
