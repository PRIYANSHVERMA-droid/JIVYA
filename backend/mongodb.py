import os
from typing import Any, Optional

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from gridfs.errors import NoFile
from motor.motor_asyncio import AsyncIOMotorGridFSBucket


class MongoStore:
    def __init__(self) -> None:
        self.uri = os.getenv("MONGODB_URI", "").strip()
        self.database_name = os.getenv("MONGODB_DATABASE", "jivyya")
        self.client: Optional[AsyncIOMotorClient] = None
        self.database: Optional[AsyncIOMotorDatabase] = None
        self.files: Optional[AsyncIOMotorGridFSBucket] = None

    @property
    def enabled(self) -> bool:
        return bool(self.uri and self.database is not None and self.files is not None)

    async def connect(self) -> None:
        if not self.uri:
            print("[WARN] MONGODB_URI is not configured; using in-memory storage.")
            return

        self.client = AsyncIOMotorClient(self.uri, serverSelectionTimeoutMS=5000)
        try:
            await self.client.admin.command("ping")
        except Exception as error:
            self.client.close()
            self.client = None
            print(f"[WARN] MongoDB unavailable; using in-memory storage: {error}")
            return
        self.database = self.client[self.database_name]
        self.files = AsyncIOMotorGridFSBucket(self.database, bucket_name="medical_files")
        print(f"[INFO] MongoDB connected: {self.database_name}")

    async def close(self) -> None:
        if self.client is not None:
            self.client.close()

    async def save_document(self, metadata: dict[str, Any], contents: bytes) -> None:
        if not self.enabled:
            return
        assert self.database is not None
        assert self.files is not None
        file_id = await self.files.upload_from_stream(
            metadata["fileName"],
            contents,
            metadata={
                "contentType": metadata["mimeType"],
                "documentId": metadata["id"],
                "patientId": metadata["patientId"],
            },
        )
        metadata["gridFsFileId"] = str(file_id)
        metadata["storageUrl"] = f"/api/files/{file_id}"
        await self.database.documents.insert_one(metadata.copy())

    async def list_documents(self, patient_id: str) -> list[dict[str, Any]]:
        if not self.enabled:
            return []
        assert self.database is not None
        documents = []
        async for document in self.database.documents.find({"patientId": patient_id}).sort("uploadedAt", -1):
            document.pop("_id", None)
            documents.append(document)
        return documents

    async def delete_document(self, document_id: str) -> bool:
        if not self.enabled:
            return False
        assert self.database is not None
        assert self.files is not None
        document = await self.database.documents.find_one_and_delete({"id": document_id})
        if document is None:
            return False
        gridfs_id = document.get("gridFsFileId")
        if gridfs_id:
            from bson import ObjectId

            await self.files.delete(ObjectId(gridfs_id))
        return True

    async def open_file(self, file_id: str) -> tuple[Any, dict[str, Any]]:
        if not self.enabled:
            raise NoFile(file_id)
        assert self.files is not None
        from bson import ObjectId

        file_info = await self.files.find({"_id": ObjectId(file_id)}).to_list(length=1)
        if not file_info:
            raise NoFile(file_id)
        return await self.files.open_download_stream(ObjectId(file_id)), file_info[0]