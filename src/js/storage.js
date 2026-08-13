/**
 * DocMind AI - LocalStorage Persistence Manager
 */

const STORAGE_KEYS = {
    DOCUMENTS: 'docmind_msme_documents',
    BUNDLES: 'docmind_msme_bundles',
    SETTINGS: 'docmind_msme_settings'
};

class StorageManager {
    static getDocuments() {
        try {
            const data = localStorage.getItem(STORAGE_KEYS.DOCUMENTS);
            if (!data) {
                // Initialize with mock data on first load
                this.saveDocuments(INITIAL_MSME_DOCUMENTS);
                return INITIAL_MSME_DOCUMENTS;
            }
            return JSON.parse(data);
        } catch (e) {
            console.error("Failed to load documents from LocalStorage", e);
            return INITIAL_MSME_DOCUMENTS;
        }
    }

    static saveDocuments(documents) {
        try {
            localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(documents));
        } catch (e) {
            console.error("Failed to save documents to LocalStorage", e);
        }
    }

    static addDocument(doc) {
        const docs = this.getDocuments();
        docs.unshift(doc);
        this.saveDocuments(docs);
        return docs;
    }

    static deleteDocument(docId) {
        let docs = this.getDocuments();
        docs = docs.filter(d => d.id !== docId);
        this.saveDocuments(docs);
        return docs;
    }

    static getBundles() {
        try {
            const data = localStorage.getItem(STORAGE_KEYS.BUNDLES);
            if (!data) {
                this.saveBundles(INITIAL_TASK_BUNDLES);
                return INITIAL_TASK_BUNDLES;
            }
            return JSON.parse(data);
        } catch (e) {
            console.error("Failed to load bundles from LocalStorage", e);
            return INITIAL_TASK_BUNDLES;
        }
    }

    static saveBundles(bundles) {
        try {
            localStorage.setItem(STORAGE_KEYS.BUNDLES, JSON.stringify(bundles));
        } catch (e) {
            console.error("Failed to save bundles to LocalStorage", e);
        }
    }

    static addBundle(bundle) {
        const bundles = this.getBundles();
        bundles.unshift(bundle);
        this.saveBundles(bundles);
        return bundles;
    }

    static getTheme() {
        return localStorage.getItem('docmind_theme') || 'dark';
    }

    static setTheme(theme) {
        localStorage.setItem('docmind_theme', theme);
    }
}
