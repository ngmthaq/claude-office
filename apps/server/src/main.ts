import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import websocket from '@fastify/websocket';
import { HOST, IS_PRODUCTION, LOG_LEVEL, PORT, WEB_DIST_DIR } from '@/configs/app.config.ts';
import { openDatabase, runMigrations } from '@/configs/database.config.ts';
import { WS_MAX_PAYLOAD_BYTES } from '@/configs/limits.config.ts';
import { AccountController } from '@/controllers/account.controller.ts';
import { CodeViewerController } from '@/controllers/code-viewer.controller.ts';
import { CommandController } from '@/controllers/command.controller.ts';
import { FileController } from '@/controllers/file.controller.ts';
import { FolderController } from '@/controllers/folder.controller.ts';
import { HistoryController } from '@/controllers/history.controller.ts';
import { McpController } from '@/controllers/mcp.controller.ts';
import { PermissionController } from '@/controllers/permission.controller.ts';
import { RoomController } from '@/controllers/room.controller.ts';
import { SessionController } from '@/controllers/session.controller.ts';
import { SystemController } from '@/controllers/system.controller.ts';
import { OriginCheckMiddleware } from '@/middlewares/origin-check.middleware.ts';
import { AccountRepository } from '@/repositories/account.repository.ts';
import { ClaudeCliRepository } from '@/repositories/claude-cli.repository.ts';
import { CommandRepository } from '@/repositories/command.repository.ts';
import { FileRepository } from '@/repositories/file.repository.ts';
import { GitRepository } from '@/repositories/git.repository.ts';
import { FolderRepository } from '@/repositories/folder.repository.ts';
import { HistoryRepository } from '@/repositories/history.repository.ts';
import { RoomRepository } from '@/repositories/room.repository.ts';
import { SessionStoreRepository } from '@/repositories/session-store.repository.ts';
import { TranscriptSystemRowsRepository } from '@/repositories/transcript-system-rows.repository.ts';
import { SubagentTranscriptRepository } from '@/repositories/subagent-transcript.repository.ts';
import { registerWsRoute } from '@/routes/ws.route.ts';
import { AccountAuthService } from '@/services/account-auth.service.ts';
import { AccountService } from '@/services/account.service.ts';
import { AttachmentService } from '@/services/attachment.service.ts';
import { CatalogService } from '@/services/catalog.service.ts';
import { EventBusService } from '@/services/event-bus.service.ts';
import { PermissionService } from '@/services/permission.service.ts';
import { RoomService } from '@/services/room.service.ts';
import { SdkEventMapperService } from '@/services/sdk-event-mapper.service.ts';
import { UsageLimitService } from '@/services/usage-limit.service.ts';
import { SessionInfoService } from '@/services/session-info.service.ts';
import { SessionService } from '@/services/session.service.ts';

const app = Fastify({ logger: { level: LOG_LEVEL } });

const WEB_INDEX_FILE = 'index.html';
const WEB_BUILD_MISSING_MESSAGE = 'web build not found, run pnpm build';

const registerWebApp = async (): Promise<void> => {
  if (!existsSync(join(WEB_DIST_DIR, WEB_INDEX_FILE))) {
    app.log.error({ dir: WEB_DIST_DIR }, WEB_BUILD_MISSING_MESSAGE);
    process.exit(1);
  }
  await app.register(fastifyStatic, { root: WEB_DIST_DIR });
};

async function main(): Promise<void> {
  const db = openDatabase();
  const applied = runMigrations(db);
  app.log.info({ applied }, 'migrations applied');
  await app.register(websocket, { options: { maxPayload: WS_MAX_PAYLOAD_BYTES } });
  if (IS_PRODUCTION) await registerWebApp();

  const roomRepository = new RoomRepository(db);
  const accountRepository = new AccountRepository(db);
  const claudeCliRepository = new ClaudeCliRepository();
  const sessionStoreRepository = new SessionStoreRepository();
  const folderRepository = new FolderRepository();
  const fileRepository = new FileRepository();
  const commandRepository = new CommandRepository();
  const transcriptSystemRowsRepository = new TranscriptSystemRowsRepository();
  const historyRepository = new HistoryRepository(folderRepository, transcriptSystemRowsRepository);
  const subagentTranscriptRepository = new SubagentTranscriptRepository();
  const gitRepository = new GitRepository();
  const sdkEventMapperService = new SdkEventMapperService();
  const eventBusService = new EventBusService();
  const accountAuthService = new AccountAuthService(
    accountRepository,
    claudeCliRepository,
    eventBusService,
    app.log,
  );
  const permissionService = new PermissionService(sessionStoreRepository, eventBusService, app.log);
  const sessionInfoService = new SessionInfoService(gitRepository, eventBusService, app.log);
  const usageLimitService = new UsageLimitService(eventBusService, app.log);
  const attachmentService = new AttachmentService();
  const sessionService = new SessionService(
    roomRepository,
    sessionStoreRepository,
    historyRepository,
    subagentTranscriptRepository,
    folderRepository,
    sdkEventMapperService,
    eventBusService,
    permissionService,
    sessionInfoService,
    usageLimitService,
    attachmentService,
    accountRepository,
    accountAuthService,
    app.log,
  );
  const roomService = new RoomService(
    roomRepository,
    accountRepository,
    sessionStoreRepository,
    eventBusService,
    sessionService,
    app.log,
  );
  const accountService = new AccountService(
    accountRepository,
    accountAuthService,
    eventBusService,
    app.log,
  );
  const catalogService = new CatalogService(
    sessionStoreRepository,
    commandRepository,
    accountRepository,
    app.log,
  );
  sessionService.loadClosedRooms();

  await app.register(registerWsRoute, {
    originCheckMiddleware: new OriginCheckMiddleware(),
    eventBusService,
    sessionService,
    roomService,
    usageLimitService,
    systemController: new SystemController(),
    sessionController: new SessionController(sessionService),
    roomController: new RoomController(roomService),
    permissionController: new PermissionController(permissionService),
    folderController: new FolderController(folderRepository),
    fileController: new FileController(sessionService, folderRepository, fileRepository),
    codeViewerController: new CodeViewerController(
      sessionService,
      folderRepository,
      fileRepository,
      gitRepository,
    ),
    commandController: new CommandController(catalogService),
    mcpController: new McpController(catalogService),
    historyController: new HistoryController(sessionService),
    accountController: new AccountController(accountService, accountAuthService),
    accountService,
    accountAuthService,
  });
  app.addHook('onClose', () => {
    accountAuthService.stopAll();
    sessionService.closeAll();
    db.close();
  });
  await app.listen({ host: HOST, port: PORT });
  void accountAuthService.refreshAll();
}

main().catch((error: unknown) => {
  app.log.error({ err: error }, 'server failed to start');
  process.exit(1);
});
