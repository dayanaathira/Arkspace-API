import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import e from 'express';
import { DefaultExperiencesDto, ExperiencesDto } from './dto/experiences.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ExperiencesService {
  constructor(private readonly errorHandler: ErrorHandlerService) {}

  async getExperiences(userId: string): Promise<DefaultExperiencesDto[]> {
    try {
      if (userId !== 'uu-id-123-dasd343534-sfsda-dsad') {
        throw this.errorHandler.throwCustomError(
          'User not found',
          HttpStatus.NOT_FOUND,
        );
      }

      const experiences = [
        {
          id: 1,
          company: 'TM Research & Development',
          role: 'Backend Software Engineer',
          location: 'Cyberjaya, Selangor',
          duration: 'Mar 2022 - present',
          type: 'Full-time (absorbed from intern)',
        },
        {
          id: 2,
          company: 'Epnox Technologies Sdn Bhd',
          role: 'Backend Intern',
          location: 'Bandar Sunway, Selangor',
          duration: 'Jul 2019 - Sep 2019',
          type: 'Internship',
        },
      ];

      return plainToInstance(DefaultExperiencesDto, experiences, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ExperiencesService,
        ' getExperiences',
      );
    }
  }

  async getExperiencesDetails(
    userId: string,
    experienceId: number,
  ): Promise<ExperiencesDto> {
    try {
      if (userId !== 'uu-id-123-dasd343534-sfsda-dsad') {
        throw this.errorHandler.throwCustomError(
          'User not found',
          HttpStatus.NOT_FOUND,
        );
      }

      if (experienceId !== 1 && experienceId !== 2) {
        throw this.errorHandler.throwCustomError(
          'Experience not found',
          HttpStatus.NOT_FOUND,
        );
      }

      let experiences = {};

      switch (experienceId) {
        case 1:
          experiences = {
            company: 'TM Research & Development',
            role: 'Backend Software Engineer',
            location: 'Cyberjaya, Selangor',
            duration: 'Mar 2022 - present',
            type: 'Full-time (absorbed from intern)',
            details: [
              {
                id: 1,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Developed and maintained NestJS REST APIs for fleet management, workforce analytics, OSHE systems, and IDP platforms',
              },
              {
                id: 2,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Optimised IDP platform backend to support 5,000 concurrent users via code-level refactoring and query optimisation',
              },
              {
                id: 3,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Implemented Microsoft Entra ID (OAuth2/OIDC) + JWT SSO across 4+ enterprise apps — zero unauthorised access incidents',
              },
              {
                id: 4,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Built real-time WebSocket dashboards for live data streaming and workforce analytics across multiple tenant organisations',
              },
              {
                id: 5,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Integrated Hikvision external APIs for live camera and surveillance data feeds into dashboards',
              },
              {
                id: 6,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Designed IoT device data processing engine ensuring accurate, reliable event capture at scale',
              },
              {
                id: 7,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Built multi-tenant backend architecture supporting clustered deployments across multiple organisations',
              },
              {
                id: 8,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Integrated Billplz payment gateway into microservices-based system for secure transaction processing',
              },
              {
                id: 9,
                name: 'API Development & Business Critical Systems',
                experienceId: 1,
                description:
                  'Integrated DroneDB external API for geospatial and operational data handling',
              },
              {
                id: 10,
                name: 'Backend Infrastructure & DevOps',
                experienceId: 1,
                description:
                  'Designed, deployed and maintained containerised services using Docker across dev, staging, and production',
              },
              {
                id: 11,
                name: 'Backend Infrastructure & DevOps',
                experienceId: 1,
                description:
                  'Automated microservices deployments via GitLab CI/CD + Cloud Alpha Edge (CAE) + Kubix — cut deployment time significantly',
              },
              {
                id: 12,
                name: 'Backend Infrastructure & DevOps',
                experienceId: 1,
                description:
                  'Supported Kubernetes-based deployments, gained hands-on container orchestration experience',
              },
              {
                id: 13,
                name: 'Backend Infrastructure & DevOps',
                experienceId: 1,
                description:
                  'Implemented and managed RabbitMQ for inter-service communication and secure data stream exposure to external partners',
              },
              {
                id: 14,
                name: 'Backend Infrastructure & DevOps',
                experienceId: 1,
                description:
                  'Configured Nginx for backend service routing and environment-based deployments',
              },
              {
                id: 15,
                name: 'Cloud Migration & R&D',
                experienceId: 1,
                description:
                  'Led migration from Digital Ocean to Cloud Alpha Edge using Docker Compose + Node-RED workflows',
              },
              {
                id: 16,
                name: 'Cloud Migration & R&D',
                experienceId: 1,
                description:
                  'Maintained PostgreSQL, MySQL, MongoDB databases with scheduled backup and recovery across production systems',
              },
              {
                id: 17,
                name: 'Cloud Migration & R&D',
                experienceId: 1,
                description:
                  'Deployed and configured a Hyperledger Besu node on CyberChain network — hands-on blockchain R&D initiative',
              },
            ],
            stack: [
              { id: 1, name: 'TypeScript', proficiency: 'intermediate' },
              { id: 2, name: 'Node.js', proficiency: 'intermediate' },
              { id: 3, name: 'Python', proficiency: 'beginner' },
              { id: 4, name: 'SQL', proficiency: 'intermediate' },
              { id: 5, name: 'NestJS', proficiency: 'intermediate' },
              { id: 6, name: 'Express', proficiency: 'intermediate' },
              { id: 7, name: 'Angular', proficiency: 'beginner' },
              { id: 8, name: 'PostgreSQL', proficiency: 'intermediate' },
              { id: 9, name: 'MySQL', proficiency: 'intermediate' },
              { id: 10, name: 'MongoDB', proficiency: 'beginner' },
              { id: 11, name: 'Docker', proficiency: 'intermediate' },
              { id: 12, name: 'Kubernetes', proficiency: 'beginner' },
              { id: 13, name: 'Nginx', proficiency: 'intermediate' },
              { id: 14, name: 'GitLab CI/CD', proficiency: 'intermediate' },
            ],
          };
          break;
        case 2:
          experiences = {
            company: 'Epnox Technologies Sdn Bhd',
            role: 'Backend Intern',
            location: 'Bandar Sunway, Selangor',
            duration: 'Jul 2019 - Sep 2019',
            type: 'Internship',
            details: [
              {
                id: 1,
                name: 'Responsibilities',
                experienceId: 2,
                description:
                  'Tested and documented API performance using Node.js',
              },
              {
                id: 2,
                name: 'Responsibilities',
                experienceId: 2,
                description:
                  'Conducted research and data analysis for web development projects',
              },
              {
                id: 3,
                name: 'Responsibilities',
                experienceId: 2,
                description:
                  'Developed a web application prototype using HTML and JavaScript',
              },
              {
                id: 4,
                name: 'Responsibilities',
                experienceId: 2,
                description:
                  'Supported the team on face recognition and person detection evaluation',
              },
            ],
            stack: [
              { id: 1, name: 'Node.js', proficiency: 'beginner' },
              { id: 2, name: 'HTML', proficiency: 'beginner' },
              { id: 3, name: 'JavaScript', proficiency: 'beginner' },
            ],
          };
          break;
      }

      return plainToInstance(ExperiencesDto, experiences, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ExperiencesService,
        ' getExperiences',
      );
    }
  }
}
