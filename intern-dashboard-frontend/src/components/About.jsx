import React from "react";

const About = () => {
  return (
    <div className="grow p-8">
      <h1 className="text-3xl font-bold mb-4 text-blue-900 dark:text-blue-400">
        About Turbo Cart
      </h1>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          <strong>Turbo Cart</strong> is a modern e-commerce admin dashboard
          designed to give you full control over your store operations.  
          Manage orders, products, customers, and more — all from one place.
        </p>

        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Built with <span className="font-semibold">React</span> and{" "}
          <span className="font-semibold">Tailwind CSS</span>, Turbo Cart
          delivers fast performance and a responsive design so you can manage
          your store on any device.
        </p>

        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-gray-800 dark:text-gray-200">
            <strong>Version:</strong> 1.0.0
          </p>
          <p className="text-gray-800 dark:text-gray-200">
            <strong>Developed by:</strong> Turbo Cart Team
          </p>
          <p className="text-gray-800 dark:text-gray-200">
            <strong>Website:</strong>{" "}
            <a
              href="https://turbocart.com"
              className="text-blue-600 dark:text-blue-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.turbocart.com
            </a>
          </p>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2 text-blue-900 dark:text-blue-400">
          Key Features:
        </h2>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
          <li>📦 Product management</li>
          <li>🛒 Order tracking</li>
          <li>👥 Customer management</li>
          <li>📊 Real-time sales analytics</li>
          <li>⚙️ Customizable dashboard header</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
