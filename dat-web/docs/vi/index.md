---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT là định dạng token truy cập dùng cho xác thực không trạng thái.",
    sessionUse: "Máy chủ xác minh token trong mỗi yêu cầu mà không cần lưu thông tin phiên. Token có thể chứa cả dữ liệu công khai lẫn dữ liệu đã mã hóa.",
    quantumTitle: "Hỗ trợ chữ ký hậu lượng tử",
    quantumNote: "DAT hiện hỗ trợ chữ ký số hậu lượng tử ML-DSA.",
    demoTitle: "Bản demo chứng chỉ",
    start: "Bắt đầu tìm hiểu DAT",
    startNote: "Tìm hiểu lần lượt vai trò của token, chứng chỉ, dịch vụ phát hành và dịch vụ xác minh.",
    specification: "Đặc tả token",
    structure: "Cấu trúc DAT",
    wireNote: "DAT là chuỗi ASCII được phân tách bằng dấu chấm (.). Mỗi trường xuất hiện đúng một lần theo thứ tự cố định; chữ ký bảo đảm các byte của những trường phía trước đúng như khi được truyền đi.",
    sdk: "Ví dụ mã theo ngôn ngữ",
    flow: "Luồng sử dụng",
    certificates: "Chứng chỉ gộp phương thức và khóa ký, mã hóa, thời gian phát hành và TTL. Với DAT CMS, mỗi dịch vụ có thể đồng bộ chứng chỉ phát hành hoặc chứng chỉ chỉ xác minh mà không cần tự phân phối.",
    flowNote: "Tương tự JWT, ứng dụng khách gửi token cùng các yêu cầu tiếp theo. Dịch vụ phát hành tạo DAT bằng chứng chỉ đầy đủ, còn dịch vụ xác minh kiểm tra DAT bằng chứng chỉ chỉ xác minh. DAT CMS là tùy chọn; môi trường tự phân phối chứng chỉ có thể chỉ dùng trình quản lý cục bộ của thư viện máy khách.",
};

const fields = [
    {name: 'expire', type: 'uint64 (thập phân)', note: 'Thời gian Unix khi DAT hết hạn.'},
    {name: 'cid', type: 'uint64 (thập lục phân)', note: 'ID chứng chỉ dùng để xác minh.'},
    {name: 'plain', type: 'Base64Url', note: 'Byte công khai không mã hóa.'},
    {name: 'secure', type: 'Base64Url', note: 'Byte được bảo vệ bằng AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'Chữ ký xác minh toàn bộ các trường phía trước.'},
];

const features = [
    {title: 'Thời hạn là một phần của đặc tả', desc: 'Mọi DAT đều có thời điểm hết hạn. Mỗi ứng dụng không tự diễn giải tuổi thọ token theo cách riêng.'},
    {title: 'Tách dữ liệu công khai và dữ liệu mã hóa', desc: 'Đặt giá trị cần cho định tuyến vào plain và giá trị không được để lộ vào secure.'},
    {title: 'Chứng chỉ lựa chọn khóa', desc: 'cid của token chỉ tới chứng chỉ cần xác minh. Token cũ vẫn xác minh được trong quá trình xoay vòng khóa.'},
    {title: 'Các dịch vụ không cần gọi trực tiếp lẫn nhau', desc: 'Khi mỗi dịch vụ có cùng bộ chứng chỉ, dịch vụ phát hành và xác minh có thể vận hành riêng.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Người dùng', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Tạo và lưu chứng chỉ', 'Phân phối chứng chỉ cho dịch vụ']}"
    :service="{servers: [
        {label: 'Dịch vụ phát hành', kind: 'issuer', icon: 'login', request: 'Yêu cầu xác thực', response: 'Phát hành DAT', sync: 'Đồng bộ chứng chỉ có thể phát hành'},
        {label: 'Dịch vụ xác minh', kind: 'verifier', icon: 'apps', request: 'Yêu cầu kèm DAT', response: 'Phản hồi sau xác minh', sync: 'Đồng bộ chứng chỉ chỉ xác minh'},
    ]}"
/>

</template>
</JournalHome>
