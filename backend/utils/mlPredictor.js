const { spawn } = require('child_process');

function predictRisk(turbidity, pH) {
  return new Promise((resolve, reject) => {
    const process = spawn('python', ['../ml-models/predict.py', turbidity, pH]);

    let result = '';
    process.stdout.on('data', data => {
      result += data.toString();
    });

    process.stderr.on('data', err => {
      reject(err.toString());
    });

    process.on('close', () => {
      try {
        const parsed = JSON.parse(result);
        resolve(parsed.risk);
      } catch (e) {
        reject("Failed to parse prediction");
      }
    });
  });
}

module.exports = { predictRisk };
