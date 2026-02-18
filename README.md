# SEP Automation Framework

The Self Enrollment Portal System is designed to facilitate a secure and efficient checkout experience for customers purchasing products or services online. This system encompasses features such as product selection, personal details entry, payment plan selection, terms and conditions agreement, and payment processing.

## Table of Contents
1. [Prerequisites](#Prerequisites)
2. [Environment Setup](#environment-setup)
3. [Framework Structure and Usage](#framework-structure-and-usage)
4. [Project and Git Workflow](#project-and-git-workflow)<br>

## Prerequisites

Before you begin, ensure you have the following installed on your system:
- Node.js (v18 or higher)
- npm (v6 or higher), which comes with Node.js
- Visual Studio Code
- Git
- Playwright Test
- cucumber (v10 or higher)
- cucumber-html-reporter (v7 or higher)

To install necessary libraries, open your terminal and run:
```
npm install @playwright/test @cucumber/cucumber cucumber-html-reporter
```
<br>

## Environment Setup

### 1. Open the Folder in VS Code
1.1 Open the VS Code App  
1.2 Go to `File` and click `Open Folder`  
1.3 Select the "sep-automation" folder under the VS Code Projects

### 2. Install VS Code Extensions
Install the following extensions for a better development experience:
- Better Comments
- Cucumber (Gherkin) Full Support
- Material Icon Theme
- NPM
- npm Intellisense
- NPM Run
- Playwright Snippets
- Tabnine

### 3. Add Environment Variables to User Settings Json File (settings.json) in VS Code
3.1 Open the Environment Variables.txt file.<br>
3.2 Add the credentials & [test card](https://docs.stripe.com/testing) info to the settings.json file of VS Code user settings as environment variables<br>
3.3 Add the environment variables under terminal.integrated.env.windows

### 4. Run the "test:tag" Script
Go to the package.json file and run the "test:tag" script to verify the setup.<br>

## Framework Structure and Usage

### 1. The `features` folder
This folder is used for storing the feature files, each feature file has a unique tag name which can be used to run specific feature in `package.json` file

### 2. The `hooks` Folder
This folder contains the globalHooks for cucumber step definitions.<br> It also has the playwright utility for page & browser

### 3. The `pages` Folder
This folder is used for storing webelements of the pages.<br>
BasePage must be the parent class of all the page classes.<br>
Every single page class must be added and initialized in the `globalPagesSetup.js` to be able to locate elements of each pages by using same page fixture of playwright

### 4. The `steps` Folder
This folder is used for storing the step definitions of the features.<br>
The file names of the steps should match with its feature file's name.<br>

### 5. `cucumber.cjs` File
A CommonJS configuration file for CucumberJS, managing settings for BDD-style automated tests. It includes paths for step definitions, support files, plugins, and output formatting options, allowing customization of test execution.

### 6. `package.json` File
The `package.json` file for the "sep-automation" project includes several key sections:

- **`name`**: Identifies the project as "sep-automation".
- **`version`**: Marks the current version at "1.0.0".
- **`main`**: Points to the main entry file of the project, "index.js".
- **`scripts`**: Defines custom scripts for the project.
- **`dependencies`**: Lists project dependencies, including Cucumber, Playwright for testing, and dotenv for environment variable management.
- **`type`**: Specifies the module system, set to "module" for ES Module support.

This setup facilitates BDD-style testing with CucumberJS and Playwright, and includes cross-platform support for viewing test reports.<br>

Happy testing!
