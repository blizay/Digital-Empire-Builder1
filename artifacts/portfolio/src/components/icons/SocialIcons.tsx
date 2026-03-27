export function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#1877F2"/>
      <path d="M16.5 8H14.5C13.948 8 13.5 8.448 13.5 9V11H16.5L16 14H13.5V22H10.5V14H8.5V11H10.5V9C10.5 6.791 12.291 5 14.5 5H16.5V8Z" fill="white"/>
    </svg>
  );
}

export function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ig-gradient" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497"/>
          <stop offset="5%" stopColor="#fdf497"/>
          <stop offset="45%" stopColor="#fd5949"/>
          <stop offset="60%" stopColor="#d6249f"/>
          <stop offset="90%" stopColor="#285AEB"/>
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-gradient)"/>
      <path d="M12 7C9.239 7 7 9.239 7 12C7 14.761 9.239 17 12 17C14.761 17 17 14.761 17 12C17 9.239 14.761 7 12 7ZM12 15.333C10.159 15.333 8.667 13.841 8.667 12C8.667 10.159 10.159 8.667 12 8.667C13.841 8.667 15.333 10.159 15.333 12C15.333 13.841 13.841 15.333 12 15.333Z" fill="white"/>
      <circle cx="17.4" cy="6.6" r="1.1" fill="white"/>
    </svg>
  );
}

export function XIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#000000"/>
      <path d="M17.751 4H20.818L14.118 11.62L22 20H15.831L10.994 13.809L5.465 20H2.396L9.561 11.847L2 4H8.328L12.701 9.631L17.751 4ZM16.678 18.151H18.375L7.404 5.737H5.581L16.678 18.151Z" fill="white"/>
    </svg>
  );
}

export function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#0A66C2"/>
      <path d="M7.5 9.5H5V19H7.5V9.5Z" fill="white"/>
      <circle cx="6.25" cy="6.75" r="1.5" fill="white"/>
      <path d="M19 13.5C19 11.567 17.433 10 15.5 10C14.394 10 13.413 10.528 12.75 11.358V10H10.25V19H12.75V14.25C12.75 13.284 13.534 12.5 14.5 12.5C15.466 12.5 16.25 13.284 16.25 14.25V19H19V13.5Z" fill="white"/>
    </svg>
  );
}

export function YouTubeIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#FF0000"/>
      <path d="M21.543 7.104C21.305 6.231 20.624 5.545 19.758 5.305C18.201 4.875 12 4.875 12 4.875C12 4.875 5.799 4.875 4.242 5.305C3.376 5.545 2.695 6.231 2.457 7.104C2.031 8.677 2.031 12 2.031 12C2.031 12 2.031 15.323 2.457 16.896C2.695 17.769 3.376 18.455 4.242 18.695C5.799 19.125 12 19.125 12 19.125C12 19.125 18.201 19.125 19.758 18.695C20.624 18.455 21.305 17.769 21.543 16.896C21.969 15.323 21.969 12 21.969 12C21.969 12 21.969 8.677 21.543 7.104ZM9.938 15.156V8.844L15.469 12L9.938 15.156Z" fill="white"/>
    </svg>
  );
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#25D366"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M12 4C7.582 4 4 7.582 4 12C4 13.526 4.425 14.955 5.162 16.175L4.058 20L7.979 18.916C9.16 19.591 10.533 20 12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4ZM15.894 14.376C15.728 14.838 14.947 15.256 14.554 15.31C14.199 15.359 13.748 15.38 13.253 15.213C12.952 15.114 12.564 14.979 12.067 14.762C10.141 13.938 8.903 12.005 8.807 11.875C8.712 11.745 8.048 10.875 8.048 9.974C8.048 9.073 8.532 8.631 8.714 8.436C8.897 8.241 9.111 8.193 9.241 8.193C9.37 8.193 9.5 8.194 9.614 8.199C9.735 8.205 9.896 8.155 10.055 8.536C10.219 8.927 10.614 9.827 10.663 9.923C10.712 10.019 10.745 10.131 10.68 10.261C10.614 10.391 10.582 10.471 10.487 10.583C10.392 10.694 10.287 10.831 10.202 10.916C10.107 11.011 10.008 11.114 10.119 11.31C10.231 11.505 10.61 12.12 11.166 12.616C11.879 13.253 12.481 13.454 12.677 13.55C12.872 13.646 12.984 13.63 13.096 13.501C13.208 13.372 13.571 12.945 13.699 12.75C13.827 12.555 13.956 12.587 14.134 12.651C14.312 12.715 15.21 13.158 15.406 13.254C15.601 13.35 15.73 13.398 15.779 13.478C15.828 13.557 15.828 13.914 15.894 14.376Z" fill="white"/>
    </svg>
  );
}

export function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#010101"/>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34l-.02-8.27a8.14 8.14 0 0 0 4.78 1.53V5.13a4.85 4.85 0 0 1-1-.44z" fill="white"/>
    </svg>
  );
}
