import Button from "../components/Button";

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container-page text-center">
        <p className="text-8xl font-extrabold text-orange-100">404</p>
        <h1 className="mt-5 text-3xl font-extrabold">Page not found</h1>
        <p className="mt-3 text-slate-500">
          The page you are looking for does not exist.
        </p>
        <Button to="/" className="mt-7">
          Back to homepage
        </Button>
      </div>
    </section>
  );
}
