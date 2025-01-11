import React, { useState } from 'react';
import styled from 'styled-components';

const Card = () => {
  const [visible, setVisible] = useState(true);

  const handleAccept = () => {
    setVisible(false);
  };

  return visible ? (
    <StyledWrapper>
      <div className="card">
        <div className="content">
          <span className="icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" height={46} width={65}>
              <path stroke="#000" fill="#EAB789" d="M49.157 15.69L44.58.655l-12.422 1.96L21.044.654l-8.499 2.615-6.538 5.23-4.576 9.153v11.114l4.576 8.5 7.846 5.23 10.46 1.96 7.845-2.614 9.153 2.615 11.768-2.615 7.846-7.846 1.96-5.884.655-7.191-7.846-1.308-6.537-3.922z" />
              <path fill="#9C6750" d="M32.286 3.749c-6.94 3.65-11.69 11.053-11.69 19.591 0 8.137 4.313 15.242 10.724 19.052a20.513 20.513 0 01-8.723 1.937c-11.598 0-21-9.626-21-21.5 0-11.875 9.402-21.5 21-21.5 3.495 0 6.79.874 9.689 2.42z" clipRule="evenodd" fillRule="evenodd" />
              <path fill="#634647" d="M64.472 20.305a.954.954 0 00-1.172-.824 4.508 4.508 0 01-3.958-.934.953.953 0 00-1.076-.11c-.46.252-.977.383-1.502.382a3.154 3.154 0 01-2.97-2.11.954.954 0 00-.833-.634 4.54 4.54 0 01-4.205-4.507c.002-.23.022-.46.06-.687a.952.952 0 00-.213-.767 3.497 3.497 0 01-.614-3.5.953.953 0 00-.382-1.138 3.522 3.522 0 01-1.5-3.992.951.951 0 00-.762-1.227A22.611 22.611 0 0032.3 2.16 22.41 22.41 0 0022.657.001a22.654 22.654 0 109.648 43.15 22.644 22.644 0 0032.167-22.847zM22.657 43.4a20.746 20.746 0 110-41.493c2.566-.004 5.11.473 7.501 1.407a22.64 22.64 0 00.003 38.682 20.6 20.6 0 01-7.504 1.404zm19.286 0a20.746 20.746 0 112.131-41.384 5.417 5.417 0 001.918 4.635 5.346 5.346 0 00-.133 1.182A5.441 5.441 0 0046.879 11a5.804 5.804 0 00-.028.568 6.456 6.456 0 005.38 6.345 5.053 5.053 0 006.378 2.472 6.412 6.412 0 004.05 1.12 20.768 20.768 0 01-20.716 21.897z" />
            </svg>
          </span>
          <p className="title">US & EU Cookie Notice Compliance</p>
          <p className="description">
            Despite this being a FBLA Project and not a real website, we still use cookies to ensure that we give you the best experience on our website.
            We process your personal information to measure and improve our sites and
            services, to assist our campaigns and to provide personalized content.
            <br />
            For more information see our
            <a href="#" className="privacy-link">Privacy Policy</a>.
          </p>
          <button className="more-options">More Options</button>
          <button className="accept-button" type="button" onClick={handleAccept}>Accept</button>
        </div>
      </div>
    </StyledWrapper>
  ) : null;
};

const StyledWrapper = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: auto;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Ensure it appears in front of other content */

  .card {
    --shadow: rgba(60, 64, 67, 0.3) 0 1px 2px 0,
      rgba(60, 64, 67, 0.15) 0 2px 6px 2px;
    width: 80%;
    max-width: 300px;
    background-color: white;
    border-radius: 1.5rem;
    box-shadow: var(--shadow);
    margin: 20px auto;
    z-index: 10000;
  }

  .content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 2rem 1.5rem;
    position: relative;
    gap: 1rem; /* Adds space between child elements */
  }

  .icon {
    position: relative;
    margin: -4rem auto 2rem;
  }

  .title {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    text-align: left;
    color: #4b5563; /* text-zinc-700 */
  }

  .description {
    width: 100%;
    margin-bottom: 2rem; /* Increased margin */
    font-size: 0.875rem;
    text-align: justify;
    color: #4b5563; /* text-zinc-600 */
  }

  .privacy-link {
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #634647;
    transition: color 0.3s;
  }

  .privacy-link:hover {
    color: #845556; /* Darker shade on hover */
    text-decoration: underline;
  }

  .more-options {
    margin-bottom: 1rem; /* Increased margin between buttons */
    font-size: 0.875rem;
    color: #4b5563; /* text-zinc-600 */
    cursor: pointer;
    font-weight: 600;
    transition: color 0.3s;
    position: absolute;
    left: 1.5rem;
    bottom: 1.5rem;
    background: transparent;
    border: 0;
  }

  .more-options:hover {
    color: #634647; /* Darker shade on hover */
    text-decoration: underline;
  }

  .accept-button {
    position: absolute;
    right: 1.5rem;
    bottom: 1.5rem;
    padding: 0.5rem 2rem;
    font-size: 0.875rem;
    font-weight: 600;
    color: #634647;
    background-color: #ddad81;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    transition:
      background-color 0.3s,
      color 0.3s;
  }

  .accept-button:hover {
    background-color: #634647; /* Darker shade on hover */
    color: #ddad81; /* Light shade on hover */
  }
`;

export default Card;
