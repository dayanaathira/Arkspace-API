import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorHandlerService } from '../../common/services/error-handler.service';
import { ProjectsDto } from './dto/projects.dto';
import { plainToInstance } from 'class-transformer';
import { StackDto } from '../profile/dto/stack.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly errorHandler: ErrorHandlerService) {}

  async getProjects(userId: string): Promise<ProjectsDto[]> {
    try {
      if (userId !== 'uu-id-123-dasd343534-sfsda-dsad') {
        throw this.errorHandler.throwCustomError(
          'User not found',
          HttpStatus.NOT_FOUND,
        );
      }

      const projects = [
        {
          id: 1,
          userId: '1',
          name: 'idp-platform',
          stack: [
            { id: 1, name: 'NestJS' },
            { id: 2, name: 'OAuth2' },
          ],
          description:
            'Identity provider platform built with NestJS and OAuth2.',
          impact: '5k concurrent users',
          status: { id: 1, name: 'LIVE' },
        },
        {
          id: 2,
          userId: '1',
          name: 'fleet-management',
          stack: [
            { id: 3, name: 'WebSocket' },
            { id: 4, name: 'PostgreSQL' },
          ],
          description:
            'Multi-tenant fleet management system with realtime tracking.',
          impact: 'multi-tenant realtime',
          status: { id: 1, name: 'LIVE' },
        },
        {
          id: 3,
          userId: '1',
          name: 'iot-data-engine',
          stack: [
            { id: 5, name: 'RabbitMQ' },
            { id: 6, name: 'Node-RED' },
          ],
          description:
            'IoT data pipeline for high-volume event ingestion and processing.',
          impact: 'event capture at scale',
          status: { id: 1, name: 'LIVE' },
        },
        {
          id: 4,
          userId: '1',
          name: 'sso-auth-platform',
          stack: [
            { id: 7, name: 'Entra ID' },
            { id: 8, name: 'JWT' },
          ],
          description:
            'Single sign-on platform integrating Entra ID with JWT-based auth.',
          impact: '0 auth incidents',
          status: { id: 1, name: 'LIVE' },
        },
      ];

      return plainToInstance(ProjectsDto, projects, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ProjectsService,
        ' getProjects',
      );
    }
  }

  async stacks(userId: string): Promise<StackDto[]> {
    try {
      if (userId !== 'uu-id-123-dasd343534-sfsda-dsad') {
        throw this.errorHandler.throwCustomError(
          'User not found',
          HttpStatus.NOT_FOUND,
        );
      }

      const stacks = [
        // Languages
        {
          id: 1,
          name: 'Node.js',
          category: 'Languages',
          profiency: 'Intermediate',
        },
        {
          id: 2,
          name: 'TypeScript',
          category: 'Languages',
          profiency: 'Intermediate',
        },
        { id: 3, name: 'Python', category: 'Languages', profiency: 'Beginner' },
        {
          id: 4,
          name: 'SQL',
          category: 'Languages',
          profiency: 'Intermediate',
        },
        {
          id: 5,
          name: 'Shell Script',
          category: 'Languages',
          profiency: 'Beginner',
        },
        {
          id: 6,
          name: 'NoSQL',
          category: 'Languages',
          profiency: 'Intermediate',
        },
        // Frameworks
        {
          id: 7,
          name: 'NestJS',
          category: 'Frameworks',
          profiency: 'Intermediate',
        },
        {
          id: 8,
          name: 'Express',
          category: 'Frameworks',
          profiency: 'Intermediate',
        },
        {
          id: 9,
          name: 'Angular',
          category: 'Frameworks',
          profiency: 'Beginner',
        },
        // Auth & Security
        {
          id: 10,
          name: 'Microsoft Entra ID (OAuth2 / OIDC)',
          category: 'Auth & Security',
          profiency: 'Intermediate',
        },
        {
          id: 11,
          name: 'JWT',
          category: 'Auth & Security',
          profiency: 'Intermediate',
        },
        {
          id: 12,
          name: 'Role-Based Access Control (RBAC)',
          category: 'Auth & Security',
          profiency: 'Intermediate',
        },
        // Databases
        {
          id: 13,
          name: 'PostgreSQL',
          category: 'Databases',
          profiency: 'Intermediate',
        },
        {
          id: 14,
          name: 'MySQL',
          category: 'Databases',
          profiency: 'Intermediate',
        },
        {
          id: 15,
          name: 'MariaDB',
          category: 'Databases',
          profiency: 'Intermediate',
        },
        {
          id: 16,
          name: 'MongoDB',
          category: 'Databases',
          profiency: 'Beginner',
        },
        // Messaging & Realtime
        {
          id: 17,
          name: 'RabbitMQ',
          category: 'Messaging & Realtime',
          profiency: 'Intermediate',
        },
        {
          id: 18,
          name: 'WebSocket',
          category: 'Messaging & Realtime',
          profiency: 'Intermediate',
        },
        // DevOps & Infra
        {
          id: 19,
          name: 'Docker',
          category: 'DevOps & Infra',
          profiency: 'Intermediate',
        },
        {
          id: 20,
          name: 'Docker Compose',
          category: 'DevOps & Infra',
          profiency: 'Intermediate',
        },
        {
          id: 21,
          name: 'Kubernetes',
          category: 'DevOps & Infra',
          profiency: 'Beginner',
        },
        {
          id: 22,
          name: 'Nginx',
          category: 'DevOps & Infra',
          profiency: 'Intermediate',
        },
        {
          id: 23,
          name: 'GitLab CI/CD',
          category: 'DevOps & Infra',
          profiency: 'Intermediate',
        },
        {
          id: 24,
          name: 'Node-RED',
          category: 'DevOps & Infra',
          profiency: 'Intermediate',
        },
        // ORM / Libraries
        {
          id: 25,
          name: 'MikroORM',
          category: 'ORM / Libraries',
          profiency: 'Intermediate',
        },
        // External APIs
        {
          id: 26,
          name: 'Hikvision',
          category: 'External APIs',
          profiency: 'Intermediate',
        },
        {
          id: 27,
          name: 'DroneDB',
          category: 'External APIs',
          profiency: 'Intermediate',
        },
        {
          id: 28,
          name: 'Billplz',
          category: 'External APIs',
          profiency: 'Intermediate',
        },
        {
          id: 29,
          name: 'Microsoft Graph',
          category: 'External APIs',
          profiency: 'Intermediate',
        },
        // Tools
        { id: 30, name: 'Git', category: 'Tools', profiency: 'Intermediate' },
        {
          id: 31,
          name: 'Postman',
          category: 'Tools',
          profiency: 'Intermediate',
        },
        { id: 32, name: 'Jira', category: 'Tools', profiency: 'Intermediate' },
        {
          id: 33,
          name: 'Confluence',
          category: 'Tools',
          profiency: 'Intermediate',
        },
        {
          id: 34,
          name: 'VS Code',
          category: 'Tools',
          profiency: 'Intermediate',
        },
      ];

      return plainToInstance(StackDto, stacks, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw this.errorHandler.handleServiceError(
        error,
        ProjectsService,
        ' stacks',
      );
    }
  }
}
