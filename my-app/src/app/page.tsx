
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import { Container } from 'react-bootstrap';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="d-flex flex-column min-vh-100">
      <div className="px-0 justify-content-center pb-2" id="topMenu">
        <nav className="navbar">
          <Container>
            <ul className="nav justify-content-start">
              <li>
                <a className="navbar-brand" href="#">
                 <Image src="/murphyslogowhite.png" alt="Murphy's Logo" width={200} height={80} priority // optional, use for above-the-fold images to load faster
/>
                </a>
              </li>
            </ul>
            <ul className="nav justify-content-end">
              <li className="nav-item nav-link">Home</li>
              <li className="nav-item nav-link">About Us</li>
              <li className="nav-item nav-link">St. Patrick&apos;s Day</li>
              <li className="nav-item nav-link">To Go Ordering</li>
              <li className="nav-item nav-link">
                <i className="bi bi-instagram"></i>
              </li>
              <li className="nav-item nav-link">
                <i className="bi bi-facebook"></i>
              </li>
              <li className="nav-item nav-link">
                <i className="bi bi-twitter"></i>
              </li>
            </ul>
          </Container>
        </nav>
      </div>

      <div className="row d-flex align-items-center justify-content-center" id="centerText">
        <div className="col-8 text-center">
          <h1>Now accepting reservations for St Patrick&apos;s Day</h1>
          <h1>Please call 808-531-0422 for reservations</h1>
          <h1>St Patrick&apos;s Day To-Go Orders can be ordered on our website menu.</h1>
        </div>
      </div>

      <footer className="footer mt-auto py-3" id="bottomMenu">
        <Container>
          <div className="row">
            <div className="col">
              Lunch
              <hr />
              Monday - Friday: 11:00am - 2:30pm
              <br />
              Saturday - Sunday: Not open
            </div>
            <div className="col">
              Bar
              <hr />
              Monday - Friday: From 11:00am to closing
              <br />
              Saturday - Sunday: Not open
            </div>
            <div className="col">
              Dinner
              <hr />
              Monday - Friday: 5:00pm - 9:00pm
              <br />
              Saturday - Sunday: Not open
            </div>
          </div>
        </Container>
      </footer>
    </main>
  );
}