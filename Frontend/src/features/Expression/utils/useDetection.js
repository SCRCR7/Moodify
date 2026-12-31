import * as faceapi from "face-api.js";

const supportedMoods = ["happy", "sad", "surprised"];

export async function loadModels() {
  await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
  await faceapi.nets.faceExpressionNet.loadFromUri("/models");
}

export async function startCamera(videoRef) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("Camera access is unavailable. You can choose a mood below.");
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
  });

  if (!videoRef.current) {
    stream.getTracks().forEach((track) => track.stop());
    throw new Error("Camera preview is unavailable.");
  }

  videoRef.current.srcObject = stream;

  // Stop the webcam when the detector unmounts.
  return () => {
    stream.getTracks().forEach((track) => track.stop());
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };
}

export async function detectExpression(videoRef) {
  if (!videoRef.current || videoRef.current.readyState < 2) {
    return null;
  }

  const result = await faceapi
    .detectSingleFace(
      videoRef.current,
      new faceapi.TinyFaceDetectorOptions(),
    )
    .withFaceExpressions();

  if (!result) {
    return null;
  }

  // Restrict recommendations to the three supported moods.
  return supportedMoods.reduce((bestMood, mood) =>
    result.expressions[mood] > result.expressions[bestMood] ? mood : bestMood,
  );
}
