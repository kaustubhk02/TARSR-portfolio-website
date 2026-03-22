'use client'

import { MotionDiv, MotionSection, fadeInUp, staggerContainer, staggerItem } from '@/components/motion-provider'
import { SectionWrapper } from '@/components/section-wrapper'
import { ProjectImage } from '@/components/project-image'
import { TechBadge } from '@/components/tech-badge'
import { Timeline } from '@/components/timeline'
import { GalleryGrid } from '@/components/gallery-grid'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      {/* HERO SECTION */}
      <MotionSection
        {...fadeInUp}
        className="min-h-screen flex items-center justify-center px-4 py-12 lg:py-0 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 sm:space-y-10">
          <MotionDiv
            {...fadeInUp}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-balance">
              Automation Engineer
            </h1>
            <p className="text-lg sm:text-xl text-primary font-semibold tracking-wider uppercase">
              Embedded Systems | Aerospace | Control Systems
            </p>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto space-y-4"
          >
            <h2 className="text-xl sm:text-2xl text-foreground/90">
              My journey at Team Anantam Rocketry and Space Research (TARSR)
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Worked on flight computers, telemetry systems, and control mechanisms for amateur rockets. 
              Combining software, electronics, and physics to build real-world aerospace systems.
            </p>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-300"
            >
              Explore My Work <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary/50 text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors duration-300"
            >
              Contact Me <Mail className="w-4 h-4" />
            </a>
          </MotionDiv>
        </div>
      </MotionSection>

      {/* ABOUT ME SECTION */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          <MotionDiv {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">About Me</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </MotionDiv>

          <MotionDiv
            {...staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Embedded Systems',
                description: 'Designing and implementing microcontroller systems for aerospace applications'
              },
              {
                title: 'Aerospace',
                description: 'Understanding rocket dynamics, flight physics, and control systems'
              },
              {
                title: 'Control Systems',
                description: 'PID implementation and feedback control for rocket stabilization'
              }
            ].map((item, index) => (
              <MotionDiv
                key={index}
                {...staggerItem}
                className="p-4 sm:p-6 rounded-lg border border-border bg-card/50 hover:border-primary/50 transition-colors duration-300"
              >
                <h3 className="font-semibold text-primary uppercase tracking-wide text-sm mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </MotionDiv>
            ))}
          </MotionDiv>

          <MotionDiv {...fadeInUp} className="pt-4">
            <h3 className="text-lg font-semibold text-foreground mb-3">My Role at TARSR</h3>
            <div className="space-y-2 text-muted-foreground">
              <p><span className="text-primary font-semibold">Position:</span> Automation Engineer</p>
              <p><span className="text-primary font-semibold">Duration:</span> 6+ months</p>
              <p><span className="text-primary font-semibold">Key Contributions:</span> Flight computer design, telemetry implementation, ground station development</p>
            </div>
          </MotionDiv>
        </div>
      </SectionWrapper>

      {/* ABOUT TARSR SECTION */}
      <SectionWrapper className="bg-card/30">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          <MotionDiv {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">About TARSR</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </MotionDiv>

          <MotionDiv {...fadeInUp} className="space-y-4">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Team Anantam Rocketry and Space Research (TARSR) is an aerospace engineering team dedicated to 
              designing, building, and testing amateur rockets. We compete in various rocketry competitions 
              and collaborate with other clubs to advance aerospace knowledge.
            </p>
          </MotionDiv>

          <MotionDiv {...staggerContainer} className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Involvement',
                items: ['Technical discussions with rocketry clubs', 'Competition participation', 'System design and integration']
              },
              {
                title: 'Competitions',
                items: ['IN-SPACe Model Rocketry', 'CanSat Competition', 'Inter-college rocketry events']
              }
            ].map((section, idx) => (
              <MotionDiv
                key={idx}
                {...staggerItem}
                className="p-4 sm:p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors duration-300"
              >
                <h3 className="font-semibold text-primary uppercase tracking-wide text-sm mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </SectionWrapper>

      {/* FLIGHT COMPUTER SECTION */}
      <SectionWrapper id="work">
        <div className="max-w-6xl mx-auto">
          <MotionDiv {...fadeInUp} className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">My Work at TARSR</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </MotionDiv>

          {/* Flight Computer */}
          <MotionDiv {...fadeInUp} className="mb-16 space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary uppercase tracking-wide mb-4">
                Flight Computer
              </h3>
              <p className="text-muted-foreground mb-4">My primary contribution to the rocket system</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              <MotionDiv {...fadeInUp}>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">System Logic & Integration</h4>
                    <p className="text-muted-foreground text-sm">Designed comprehensive flight logic and integrated multiple sensor systems</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm text-foreground">Sensors Integrated:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• IMU (MPU6050) - Gyroscope & Accelerometer</li>
                      <li>• Pressure Sensor (BMP388) - Altitude measurement</li>
                      <li>• GPS (NEO-6M) - Position tracking</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm text-foreground">Key Features:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Real-time sensor reading and processing</li>
                      <li>• Apogee detection algorithm</li>
                      <li>• Parachute deployment trigger logic</li>
                    </ul>
                  </div>
                </div>
              </MotionDiv>

              <ProjectImage
                src="/placeholder.jpg"
                alt="Flight computer setup"
                title="Flight Computer Setup"
                caption="Integrated flight computer with sensor array including MPU6050, BMP388, GPS module, and microcontroller on custom PCB"
              />
            </div>
          </MotionDiv>

          {/* Telemetry System */}
          <MotionDiv {...fadeInUp} className="mb-16 space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary uppercase tracking-wide mb-4">
                Telemetry System
              </h3>
              <p className="text-muted-foreground mb-4">Real-time communication from rocket to ground station</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              <ProjectImage
                src="/placeholder.jpg"
                alt="Telemetry system"
                title="LoRa Telemetry Module"
                caption="SX1278 LoRa transceiver providing long-range, low-power wireless communication during flight"
              />

              <MotionDiv {...fadeInUp}>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Communication Protocol</h4>
                    <p className="text-muted-foreground text-sm">Implemented reliable LoRa-based telemetry for real-time flight data transmission</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm text-foreground">Technology:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• LoRa SX1278 module</li>
                      <li>• Long-range transmission capability</li>
                      <li>• Low power consumption</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm text-foreground">Data Transmitted:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• GPS coordinates</li>
                      <li>• Altitude & velocity</li>
                      <li>• Sensor readings</li>
                      <li>• System status</li>
                    </ul>
                  </div>
                </div>
              </MotionDiv>
            </div>
          </MotionDiv>

          {/* Data Logging */}
          <MotionDiv {...fadeInUp} className="mb-16 space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary uppercase tracking-wide mb-4">
                Data Logging
              </h3>
              <p className="text-muted-foreground mb-4">Onboard storage for post-flight analysis</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              <MotionDiv {...fadeInUp}>
                <div className="space-y-4">
                  <p className="text-muted-foreground">Implemented SD card module for reliable onboard data storage and retrieval</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm text-foreground">Features:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• CSV format data logging</li>
                      <li>• High-frequency sensor sampling</li>
                      <li>• Timestamp synchronization</li>
                      <li>• Easy post-flight analysis</li>
                    </ul>
                  </div>
                </div>
              </MotionDiv>

              <ProjectImage
                src="/placeholder.jpg"
                alt="Data logging system"
                title="SD Card Logging Module"
                caption="Microcontroller with SD card shield for reliable onboard data logging in CSV format"
              />
            </div>
          </MotionDiv>

          {/* Recovery System */}
          <MotionDiv {...fadeInUp} className="space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary uppercase tracking-wide mb-4">
                Recovery System
              </h3>
              <p className="text-muted-foreground mb-4">Automated parachute deployment at apogee</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              <ProjectImage
                src="/placeholder.jpg"
                alt="Recovery system"
                title="Parachute Deployment System"
                caption="Servo-controlled parachute mechanism triggered automatically at peak altitude for safe rocket recovery"
              />

              <MotionDiv {...fadeInUp}>
                <div className="space-y-4">
                  <p className="text-muted-foreground">Developed automated recovery mechanism ensuring safe descent and landing</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm text-foreground">System Components:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Apogee detection algorithm</li>
                      <li>• Servo motor control</li>
                      <li>• Redundancy checks</li>
                      <li>• Deployment timing optimization</li>
                    </ul>
                  </div>
                  <div className="pt-4 text-xs text-primary font-semibold">
                    Ensures predictable, safe landing of rocket at recovery location
                  </div>
                </div>
              </MotionDiv>
            </div>
          </MotionDiv>
        </div>
      </SectionWrapper>

      {/* FLIGHT LOGIC SECTION */}
      <SectionWrapper className="bg-card/30">
        <div className="max-w-4xl mx-auto">
          <MotionDiv {...fadeInUp} className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Flight Logic Flow</h2>
            <div className="h-1 w-12 bg-primary rounded mb-4" />
            <p className="text-muted-foreground">Step-by-step execution during rocket flight</p>
          </MotionDiv>

          <div className="grid md:grid-cols-2 gap-8">
            <Timeline
              steps={[
                { label: 'System Initialization', description: 'Boot sensors and verify connectivity' },
                { label: 'Telemetry Startup', description: 'Initialize LoRa communication' },
                { label: 'Launch Detection', description: 'Detect acceleration above threshold' },
                { label: 'Altitude Tracking', description: 'Continuous altitude monitoring' },
                { label: 'Apogee Detection', description: 'Identify peak altitude point' },
                { label: 'Parachute Deployment', description: 'Trigger servo at apogee' },
                { label: 'Landing', description: 'Safe descent and touch-down' },
              ]}
            />

            <ProjectImage
              src="/placeholder.jpg"
              alt="Flight diagram"
              title="Flight Logic Diagram"
              caption="Visual representation of the rocket flight sequence with automated trigger points and decision logic"
            />
          </div>
        </div>
      </SectionWrapper>

      {/* GROUND CONTROL STATION SECTION */}
      <SectionWrapper>
        <div className="max-w-6xl mx-auto">
          <MotionDiv {...fadeInUp} className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Ground Control Station</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </MotionDiv>

          <div className="grid md:grid-cols-2 gap-8 items-start mb-12">
            <MotionDiv {...fadeInUp}>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Software Implementation</h3>
                <p className="text-muted-foreground text-sm">Built GUI for real-time telemetry monitoring and data visualization</p>
                
                <div className="space-y-3 mt-4">
                  <div>
                    <p className="font-semibold text-sm text-foreground mb-2">Technology Stack:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Tkinter / PyQt5 for GUI</li>
                      <li>• Real-time graph plotting</li>
                      <li>• Serial communication handler</li>
                    </ul>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-sm text-foreground mb-2">Features:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Live altitude graph</li>
                      <li>• GPS position tracking</li>
                      <li>• Sensor value display</li>
                      <li>• Data export functionality</li>
                    </ul>
                  </div>
                </div>
              </div>
            </MotionDiv>

            <ProjectImage
              src="/placeholder.jpg"
              alt="Ground control station"
              title="GCS Dashboard"
              caption="Real-time telemetry visualization interface showing altitude, GPS, and sensor data during flight operations"
            />
          </div>
        </div>
      </SectionWrapper>

      {/* TECHNOLOGIES SECTION */}
      <SectionWrapper className="bg-card/30">
        <div className="max-w-6xl mx-auto">
          <MotionDiv {...fadeInUp} className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Technologies & Tools</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </MotionDiv>

          <MotionDiv {...staggerContainer} className="space-y-8">
            {[
              {
                category: 'Hardware',
                items: ['Arduino Uno', 'ESP32', 'MPU6050 IMU', 'BMP388 Barometer', 'NEO-6M GPS', 'SX1278 LoRa', 'SD Card Module']
              },
              {
                category: 'Software Languages',
                items: ['C++', 'Python', 'Embedded C']
              },
              {
                category: 'Libraries & Frameworks',
                items: ['Wire.h', 'SPI.h', 'TinyGPS++', 'LoRa.h', 'SD.h', 'Servo.h', 'Matplotlib', 'Pandas']
              },
              {
                category: 'GUI & Visualization',
                items: ['Tkinter', 'PyQt5', 'Real-time Plotting', 'Serial Communication']
              }
            ].map((section, idx) => (
              <MotionDiv key={idx} {...staggerItem}>
                <h3 className="font-semibold text-primary uppercase tracking-wide mb-4 text-sm">
                  {section.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {section.items.map((item, i) => (
                    <TechBadge key={i} label={item} />
                  ))}
                </div>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </SectionWrapper>

      {/* KEY LEARNINGS SECTION */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto">
          <MotionDiv {...fadeInUp} className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Key Learnings</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </MotionDiv>

          <MotionDiv {...staggerContainer} className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Embedded Systems',
                description: 'Deep understanding of microcontroller programming, sensor integration, and real-time systems'
              },
              {
                title: 'Communication Protocols',
                description: 'Experience with LoRa, GPS, I2C, and SPI protocols for multi-device coordination'
              },
              {
                title: 'Control Systems',
                description: 'Knowledge of PID loops, feedback mechanisms, and servo control for automation'
              },
              {
                title: 'Kalman Filter',
                description: 'Sensor fusion techniques for accurate state estimation from multiple sources'
              },
              {
                title: 'Aerodynamics',
                description: 'Practical understanding of rocket dynamics, stability, and recovery mechanisms'
              },
              {
                title: 'Systems Integration',
                description: 'Combining hardware, firmware, and software into cohesive aerospace systems'
              }
            ].map((item, idx) => (
              <MotionDiv
                key={idx}
                {...staggerItem}
                className="p-6 rounded-lg border border-border bg-card/50 hover:border-primary/50 transition-colors duration-300"
              >
                <h3 className="text-primary font-semibold uppercase tracking-wide text-sm mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </SectionWrapper>

      {/* GALLERY SECTION */}
      <SectionWrapper className="bg-card/30">
        <div className="max-w-6xl mx-auto">
          <MotionDiv {...fadeInUp} className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">My Journey</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </MotionDiv>

          <GalleryGrid
            items={[
              {
                src: '/placeholder.jpg',
                alt: 'Flight computer assembly',
                title: 'Flight Computer Assembly',
                caption: 'Soldering and assembling the main flight control system with integrated sensors'
              },
              {
                src: '/placeholder.jpg',
                alt: 'Telemetry testing',
                title: 'Telemetry Testing',
                caption: 'Testing LoRa communication range and reliability during system validation'
              },
              {
                src: '/placeholder.jpg',
                alt: 'Team collaboration',
                title: 'Team Collaboration',
                caption: 'Working with TARSR team on system design and technical discussions'
              },
              {
                src: '/placeholder.jpg',
                alt: 'Hardware setup',
                title: 'Hardware Setup',
                caption: 'Complete flight computer hardware configuration and integration testing'
              },
              {
                src: '/placeholder.jpg',
                alt: 'Launch preparation',
                title: 'Launch Preparation',
                caption: 'Pre-flight checks and system validation before rocket launch'
              },
              {
                src: '/placeholder.jpg',
                alt: 'Recovery operations',
                title: 'Recovery Operations',
                caption: 'Post-flight data collection and parachute system analysis'
              }
            ]}
            columns={3}
          />
        </div>
      </SectionWrapper>

      {/* TAKEAWAY SECTION */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <MotionDiv {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">My Takeaway</h2>
            <div className="h-1 w-12 bg-primary rounded mx-auto" />
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-lg border border-border bg-card/50"
          >
            <p className="text-lg sm:text-xl text-foreground/90 leading-relaxed italic">
              "This experience helped me understand how software, electronics, and physics integrate to build 
              real-world aerospace systems. Through TARSR, I learned that successful engineering requires not just 
              technical knowledge, but also teamwork, problem-solving, and the ability to iterate on complex systems."
            </p>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-300"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary/50 text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors duration-300"
            >
              Get In Touch <Mail className="w-4 h-4" />
            </a>
          </MotionDiv>
        </div>
      </SectionWrapper>

      {/* CONTACT SECTION */}
      <SectionWrapper id="contact" className="bg-card/30">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <MotionDiv {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Let's Connect</h2>
            <div className="h-1 w-12 bg-primary rounded mx-auto" />
          </MotionDiv>

          <MotionDiv
            {...staggerContainer}
            className="grid sm:grid-cols-2 gap-8"
          >
            <MotionDiv
              {...staggerItem}
              className="p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors duration-300"
            >
              <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Email</h3>
              <a
                href="mailto:your.email@example.com"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                your.email@example.com
              </a>
            </MotionDiv>

            <MotionDiv
              {...staggerItem}
              className="p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors duration-300"
            >
              <Linkedin className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">LinkedIn</h3>
              <a
                href="https://linkedin.com/in/yourprofile"
                className="text-primary hover:text-primary/80 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Your LinkedIn Profile
              </a>
            </MotionDiv>

            <MotionDiv
              {...staggerItem}
              className="p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors duration-300"
            >
              <Github className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">GitHub</h3>
              <a
                href="https://github.com/yourprofile"
                className="text-primary hover:text-primary/80 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Your GitHub
              </a>
            </MotionDiv>

            <MotionDiv
              {...staggerItem}
              className="p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors duration-300"
            >
              <div className="w-8 h-8 text-primary mx-auto mb-4 flex items-center justify-center font-semibold">
                ↗
              </div>
              <h3 className="font-semibold text-foreground mb-2">Portfolio</h3>
              <a
                href="https://yourportfolio.com"
                className="text-primary hover:text-primary/80 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit My Site
              </a>
            </MotionDiv>
          </MotionDiv>
        </div>
      </SectionWrapper>

      {/* FOOTER */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <MotionDiv
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <p className="text-muted-foreground text-sm">
              © 2024 Automation Engineer Portfolio. Designed with purpose.
            </p>
            <div className="flex justify-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Privacy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Credits
              </a>
            </div>
          </MotionDiv>
        </div>
      </footer>
    </main>
  )
}
