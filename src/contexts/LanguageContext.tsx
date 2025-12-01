import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Language = 'en' | 'vi';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface Translations {
    [key: string]: string;
}

const translations: Record<Language, Translations> = {
    en: {
        // Header
        'header.title': 'Blockchain Demo',
        'header.subtitle': 'Mutability vs Immutability',
        'nav.intro': 'Intro',
        'nav.before': 'Before (Web2)',
        'nav.after': 'After (Web3)',

        // Intro
        'intro.title': 'The Evolution of Trust',
        'intro.subtitle': 'Explore the core differences between traditional applications (Web2) and decentralized applications (Web3) through real examples.',
        'intro.before.title': 'Before Blockchain',
        'intro.before.mutable': 'Data can be edited/deleted:',
        'intro.before.mutable.desc': 'Admins or hackers can change history.',
        'intro.before.centralized': 'Centralized:',
        'intro.before.centralized.desc': 'Trust is placed in a single server or company.',
        'intro.after.title': 'After Blockchain',
        'intro.after.immutable': 'Immutable:',
        'intro.after.immutable.desc': 'Once data is written, it cannot be modified or deleted.',
        'intro.after.decentralized': 'Decentralized:',
        'intro.after.decentralized.desc': 'Trust is ensured by cryptography and a network of computers.',
        'intro.start': 'Start Demo',
        'intro.note': '*This application uses Simulation Mode so you can experience it immediately without installing a wallet.',

        // Before Demo
        'before.banner.title': 'Centralized Database (Web 2.0)',
        'before.banner.desc': 'In a traditional system, the database administrator or the server owner has absolute power. Notice how you can',
        'before.banner.edit': 'Edit',
        'before.banner.and': 'and',
        'before.banner.delete': 'Delete',
        'before.banner.desc2': 'entries below. History can be rewritten.',
        'before.form.title': 'Submit New Feedback',
        'before.form.placeholder': 'Type your feedback here...',
        'before.form.submit': 'Submit to Server',
        'before.list.title': 'Server Database Records',
        'before.list.empty': 'No records found on server.',
        'before.warning': 'Notice how easily records can be modified.',

        // After Demo
        'after.banner.title': 'Blockchain Ledger (Web3)',
        'after.banner.desc': 'Data is immutable. Once confirmed by the network (Simulated), it cannot be changed. Try to edit or delete a block - you\'ll see it\'s impossible!',
        'after.connect.button': 'Connect Simulated Wallet',
        'after.connect.desc': 'No real wallet needed - this is a simulation to demonstrate blockchain immutability.',
        'after.form.title': 'Add Block to Chain',
        'after.form.placeholder': 'Type your feedback...',
        'after.form.mining': 'Mining Block...',
        'after.form.submit': 'Mine Block',
        'after.info.title': '🔒 Immutability Demo',
        'after.info.desc': 'Unlike the "Before" tab where you can edit/delete records, blockchain data is permanent. Notice there are no Edit or Delete buttons below!',
        'after.list.title': 'Blockchain Ledger',
        'after.list.empty': 'Blockchain is empty. Mine the first block!',
        'after.list.reset': 'Reset Chain',
        'after.block.sender': 'Sender:',

        // Footer
        'footer.text': 'This is an educational DApp demonstrating core ledger concepts.',

        // Chatbot
        'chat.title': 'Blockchain Assistant',
        'chat.subtitle': 'Ask me anything about blockchain!',
        'chat.placeholder': 'Ask about blockchain, Web3, or this demo...',
        'chat.send': 'Send',
        'chat.thinking': 'Thinking...',
        'chat.welcome': 'Hi! I\'m your blockchain assistant. Ask me anything about blockchain technology, Web3, or how this demo works!',
        'chat.error': 'Sorry, I encountered an error. Please try again.',
    },
    vi: {
        // Header
        'header.title': 'Blockchain Demo',
        'header.subtitle': 'Có thể thay đổi vs Bất biến',
        'nav.intro': 'Giới thiệu',
        'nav.before': 'Trước (Web2)',
        'nav.after': 'Sau (Web3)',

        // Intro
        'intro.title': 'Sự Tiến Hóa Của Niềm Tin',
        'intro.subtitle': 'Khám phá sự khác biệt cốt lõi giữa các ứng dụng truyền thống (Web2) và ứng dụng phi tập trung (Web3) thông qua ví dụ thực tế.',
        'intro.before.title': 'Trước Blockchain',
        'intro.before.mutable': 'Dữ liệu có thể bị sửa/xóa:',
        'intro.before.mutable.desc': 'Admin hoặc hacker có thể thay đổi lịch sử.',
        'intro.before.centralized': 'Tập trung (Centralized):',
        'intro.before.centralized.desc': 'Niềm tin đặt vào một máy chủ hoặc một công ty duy nhất.',
        'intro.after.title': 'Sau Blockchain',
        'intro.after.immutable': 'Bất biến (Immutable):',
        'intro.after.immutable.desc': 'Dữ liệu một khi đã ghi thì không thể sửa đổi hay xóa bỏ.',
        'intro.after.decentralized': 'Phi tập trung (Decentralized):',
        'intro.after.decentralized.desc': 'Niềm tin được đảm bảo bằng mật mã học và mạng lưới máy tính.',
        'intro.start': 'Bắt đầu Demo',
        'intro.note': '*Ứng dụng này sử dụng chế độ mô phỏng (Simulation Mode) để bạn trải nghiệm ngay lập tức mà không cần cài đặt ví.',

        // Before Demo
        'before.banner.title': 'Cơ sở dữ liệu tập trung (Web 2.0)',
        'before.banner.desc': 'Trong hệ thống truyền thống, quản trị viên cơ sở dữ liệu hoặc chủ sở hữu máy chủ có quyền tuyệt đối. Hãy chú ý cách bạn có thể',
        'before.banner.edit': 'Sửa',
        'before.banner.and': 'và',
        'before.banner.delete': 'Xóa',
        'before.banner.desc2': 'các mục bên dưới. Lịch sử có thể bị viết lại.',
        'before.form.title': 'Gửi Phản Hồi Mới',
        'before.form.placeholder': 'Nhập phản hồi của bạn...',
        'before.form.submit': 'Gửi lên Server',
        'before.list.title': 'Bản Ghi Cơ Sở Dữ Liệu',
        'before.list.empty': 'Không tìm thấy bản ghi nào trên server.',
        'before.warning': 'Chú ý cách các bản ghi có thể dễ dàng bị sửa đổi.',

        // After Demo
        'after.banner.title': 'Sổ Cái Blockchain (Web3)',
        'after.banner.desc': 'Dữ liệu bất biến. Một khi được xác nhận bởi mạng lưới (Mô phỏng), nó không thể bị thay đổi. Hãy thử sửa hoặc xóa một block - bạn sẽ thấy điều đó là không thể!',
        'after.connect.button': 'Kết Nối Ví Mô Phỏng',
        'after.connect.desc': 'Không cần ví thật - đây là mô phỏng để minh họa tính bất biến của blockchain.',
        'after.form.title': 'Thêm Block Vào Chuỗi',
        'after.form.placeholder': 'Nhập phản hồi của bạn...',
        'after.form.mining': 'Đang Đào Block...',
        'after.form.submit': 'Đào Block',
        'after.info.title': '🔒 Demo Tính Bất Biến',
        'after.info.desc': 'Không giống tab "Trước" nơi bạn có thể sửa/xóa bản ghi, dữ liệu blockchain là vĩnh viễn. Chú ý không có nút Sửa hoặc Xóa bên dưới!',
        'after.list.title': 'Sổ Cái Blockchain',
        'after.list.empty': 'Blockchain đang trống. Đào block đầu tiên!',
        'after.list.reset': 'Đặt Lại Chuỗi',
        'after.block.sender': 'Người gửi:',

        // Footer
        'footer.text': 'Đây là một DApp giáo dục minh họa các khái niệm sổ cái cốt lõi.',

        // Chatbot
        'chat.title': 'Trợ Lý Blockchain',
        'chat.subtitle': 'Hỏi tôi bất cứ điều gì về blockchain!',
        'chat.placeholder': 'Hỏi về blockchain, Web3, hoặc demo này...',
        'chat.send': 'Gửi',
        'chat.thinking': 'Đang suy nghĩ...',
        'chat.welcome': 'Xin chào! Tôi là trợ lý blockchain của bạn. Hãy hỏi tôi bất cứ điều gì về công nghệ blockchain, Web3, hoặc cách demo này hoạt động!',
        'chat.error': 'Xin lỗi, tôi gặp lỗi. Vui lòng thử lại.',
    }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>('vi'); // Default to Vietnamese

    const t = (key: string): string => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
};
