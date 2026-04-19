import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import { Admin } from '@/models/Admin';
import { Profile } from '@/models/Profile';
import { Project } from '@/models/Project';

export async function POST() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || 'admin@webshado.com';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(password, 10);

  await Admin.findOneAndUpdate({ email }, { email, passwordHash }, { upsert: true, new: true });
  await Profile.findOneAndUpdate(
    {},
    {
      name: 'Shadrack',
      title: 'PCB Design Engineer / Electronics Engineer',
      intro: 'I build high-performance PCB and embedded systems for reliable production hardware.',
      bio: 'I specialize in electronics product development from concept to validated prototype.',
      journey: 'Hands-on experience in schematics, layout, simulation, firmware integration, and testing.',
      passion: 'Turning challenging electronics requirements into clean, manufacturable boards.',
      contact: {
        email: 'shadrack@example.com',
        linkedin: 'https://linkedin.com/in/shadrack',
        github: 'https://github.com/shadrack',
        youtube: 'https://youtube.com/@shadrack',
      },
      skills: {
        hardware: ['PCB Layout Design', 'Schematic Design', 'Multilayer PCB', 'Analog Circuit Design', 'Digital Electronics'],
        tools: ['KiCad', 'Altium Designer', 'EasyEDA', 'Proteus', 'MATLAB', 'LTspice'],
        technologies: ['ESP32', 'STM32', 'Arduino', 'IoT Systems', 'Wireless Communication'],
      },
    },
    { upsert: true, new: true }
  );

  const count = await Project.countDocuments();
  if (!count) {
    await Project.insertMany([
      {
        title: 'Wireless Volume Controller (ESP32)',
        slug: 'wireless-volume-controller-esp32',
        description: 'Low-latency wireless volume control with encoder and BLE integration.',
        tools: ['ESP32', 'KiCad', 'LTspice'],
        features: ['BLE communication', 'Rotary encoder UI', 'Low-noise analog front-end'],
      },
      {
        title: 'IoT Home Monitoring System',
        slug: 'iot-home-monitoring-system',
        description: 'Sensor fusion node for smart monitoring with cloud dashboard support.',
        tools: ['STM32', 'Altium', 'MATLAB'],
        features: ['Temperature and humidity tracking', 'Wireless telemetry', 'Power-efficient design'],
      },
    ]);
  }

  return NextResponse.json({ ok: true, seededAdmin: email });
}
