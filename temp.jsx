@layer components {
  .footer {
    --lineHeightBody: 1.1;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: center;
    width: 100vw;
    padding: var(--space3XL) var(--spaceL);
    z-index: var(--zIndex2);
    position: relative;
    color: var(--textLight);
    background-color: #151414;
  }

  .footerSection {
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .container {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    width: 100%;
    max-width: 1200px;
    padding: var(--spaceXL);
  }

  .footerCta {
    border-bottom: 1px solid #373636;
    padding: var(--spaceL) 0;
  }

  .singleCta {
    display: flex;
    align-items: center;
    margin-bottom: var(--spaceM);
  }

  .icon {
    color: #ff5e14;
    font-size: 30px;
    margin-right: var(--spaceM);
  }

  .ctaText {
    display: flex;
    flex-direction: column;
  }

  .ctaTitle {
    color: var(--textLight);
    font-size: 20px;
    font-weight: 600;
  }

  .ctaSubtitle {
    color: #757575;
    font-size: 15px;
  }

  .footerContent {
    padding: var(--spaceXL) 0;
  }

  .footerWidget {
    width: 100%;
    margin-bottom: var(--spaceXL);
  }

  .footerLogo img {
    max-width: 200px;
  }

  .footerText {
    color: var(--textSecondary);
    line-height: 1.6;
    margin-bottom: var(--spaceM);
  }

  .footerSocialIcon a {
    color: var(--textLight);
    margin-right: var(--spaceM);
    font-size: 16px;
  }

  .footerWidgetHeading {
    color: var(--textLight);
    font-size: 20px;
    font-weight: 600;
    margin-bottom: var(--spaceM);
    position: relative;
  }

  .footerWidgetHeading::before {
    content: "";
    position: absolute;
    left: 0;
    bottom: -15px;
    height: 2px;
    width: 50px;
    background: #ff5e14;
  }

  .subscribeForm input {
    padding: var(--spaceM);
    background-color: #2E2E2E;
    border: none;
    color: var(--textLight);
    width: calc(100% - 60px);
  }

  .subscribeButton {
    background: #ff5e14;
    border: none;
    padding: var(--spaceM);
  }

  .copyrightArea {
    background: #202020;
    padding: var(--spaceM);
    text-align: center;
  }

  .copyrightText {
    margin: 0;
    color: #878787;
    font-size: 14px;
  }

  .footerMenu {
    list-style: none;
    display: flex;
    justify-content: center;
    padding: 0;
  }

  .footerMenuItem {
    margin: 0 var(--spaceM);
  }

  .footerMenuLink {
    color: #878787;
    font-size: 14px;
  }

  .footerMenuLink:hover {
    color: #ff5e14;
  }

  .colXl4{
    /* Your col-xl-4 styles */
    flex: 0 0 33.3333%; /* Example grid layout */
    max-width: 33.3333%;
  }
  
  .colMd4{
    /* Your col-md-4 styles */
    flex: 0 0 33.3333%;
    max-width: 33.3333%;
  }
  
  .mb30 {
    /* Margin bottom of 30px */
    margin-bottom: 30px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    margin-right: -15px;
    margin-left: -15px;
  }
  .pt5 {
    padding-top: 3rem; /* You can adjust this value based on your design */
  }
  
  .pb5 {
    padding-bottom: 3rem; /* You can adjust this value as needed */
  }
    
}
