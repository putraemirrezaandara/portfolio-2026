export default function PageHeader({ title, thin, background = '/assets/imgs/background/bg4.jpg' }) {
  return (
    <header
      className="page-header bg-img section-padding valign"
      style={{ backgroundImage: `url('${background}')` }}
      data-overlay-dark="8"
    >
      <div className="container pt-80">
        <div className="row">
          <div className="col-12">
            <div className="text-center">
              <h1 className="text-u ls1 fz-80">
                {title} {thin && <span className="fw-200">{thin}</span>}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
