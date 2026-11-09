// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    display: inline-block;
  }

  .activity-icon {
    position: relative;
    width: 14px;
    height: 14px;
    border-radius: 50%;
  }

  .activity-circle {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    top: 0;
    left: 0;
    animation: activity-circle-pulse 9.36s infinite;
    transform: scale(0);
    opacity: 0;
  }

  .activity-circle-1 {
    background-color: #8173ee;
    animation-delay: 0s;
  }

  .activity-circle-2 {
    background-color: #65a5dd;
    animation-delay: 1.48s;
  }

  .activity-circle-3 {
    background-color: #73af69;
    animation-delay: 2.96s;
  }

  .activity-circle-4 {
    background-color: #42a3a6;
    animation-delay: 4.44s;
  }

  .activity-circle-5 {
    background-color: #e96d80;
    animation-delay: 5.92s;
  }

  .activity-circle-6 {
    background-color: #d161aa;
    animation-delay: 7.4s;
  }

  @keyframes activity-circle-pulse {
    0% {
      transform: scale(0);
      opacity: 0;
      transform-origin: left center;
    }
    5.13% {
      transform: scale(1);
      opacity: 1;
      transform-origin: left center;
    }
    15.81% {
      transform: scale(1);
      opacity: 1;
      transform-origin: right center;
    }
    20.94% {
      transform: scale(0);
      opacity: 0;
      transform-origin: right center;
    }
    100% {
      transform: scale(0);
      opacity: 0;
      transform-origin: right center;
    }
  }
`;
